"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalState, Inquiry } from '@/components/providers/GlobalProvider';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  LogOut, 
  Home, 
  MessageSquare, 
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  Eye,
  Type,
  Loader2
} from 'lucide-react';
import { Property, FacingDirection, PropertyType } from '@/lib/types';

export default function AdminPage() {
  const { properties, inquiries, addProperty, updateProperty, deleteProperty, isLoading, content, updateContent, deleteInquiry } = useGlobalState();
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'properties' | 'inquiries' | 'content'>('properties');
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // Login Logic
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${API_URL}/api/admin/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('admin_auth', 'true');
        setError('');
      } else {
        setError('Access Denied: Incorrect Passcode');
      }
    } catch {
      setError('Error connecting to server. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    const auth = sessionStorage.getItem('admin_auth');
    if (auth === 'true') setIsAuthenticated(true);
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian text-text-primary px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-10 rounded-2xl max-w-md w-full border border-gold-primary/30 shadow-[0_0_50px_rgba(0,243,255,0.1)]"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black mb-2 text-gradient">Admin Access</h1>
            <p className="text-text-secondary">Enter secure passcode to continue</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <input 
                type="password" 
                placeholder="••••"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-surface-1 border border-border-glass rounded-xl px-4 py-4 text-center text-3xl tracking-[1em] focus:outline-none focus:border-gold-primary transition-all font-mono"
                autoFocus
              />
              {error && (
                <p className="text-accent-rose text-sm text-center font-medium animate-pulse">
                  {error}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full py-6 text-lg font-bold shadow-[0_0_20px_rgba(0,243,255,0.3)]" disabled={authLoading}>
              {authLoading ? <><Loader2 size={18} className="animate-spin mr-2" />Verifying...</> : 'Unlock Dashboard'}
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian text-text-primary pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-gradient mb-2">Admin Dashboard</h1>
            <p className="text-text-secondary">Manage your portfolio and client requests</p>
          </div>
          <div className="flex gap-4">
             <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 border border-border-glass hover:bg-accent-rose/10 hover:border-accent-rose transition-all text-text-secondary hover:text-accent-rose"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-surface-1 p-1 rounded-xl border border-border-glass max-w-fit">
          <button 
            onClick={() => setActiveTab('properties')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all ${activeTab === 'properties' ? 'bg-gold-primary text-obsidian font-bold' : 'hover:bg-surface-2 text-text-secondary'}`}
          >
            <Home size={18} />
            Properties
          </button>
          <button 
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all ${activeTab === 'inquiries' ? 'bg-gold-primary text-obsidian font-bold' : 'hover:bg-surface-2 text-text-secondary'}`}
          >
            <MessageSquare size={18} />
            Inquiries
            {inquiries.length > 0 && (
              <span className="bg-accent-rose text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1 animate-pulse">
                {inquiries.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all ${activeTab === 'content' ? 'bg-gold-primary text-obsidian font-bold' : 'hover:bg-surface-2 text-text-secondary'}`}
          >
            <Type size={18} />
            Website Content
          </button>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'properties' ? (
            <motion.div 
              key="properties-tab"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Manage Properties ({properties.length})</h2>
                <Button onClick={() => setIsAdding(true)} className="gap-2">
                  <Plus size={18} />
                  Add New Property
                </Button>
              </div>

              {isLoading ? (
                <div className="grid gap-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="glass-panel p-6 rounded-xl h-28 animate-pulse bg-surface-2" />
                  ))}
                </div>
              ) : properties.length === 0 ? (
                <div className="glass-panel p-12 text-center rounded-2xl">
                  <Home size={48} className="mx-auto text-text-secondary/20 mb-4" />
                  <p className="text-text-secondary">No properties yet. Add your first listing!</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {properties.map((prop) => (
                    <div key={prop.id} className="glass-panel p-6 rounded-xl flex items-center justify-between gap-6 group hover:border-gold-primary/50 transition-all">
                      <div className="flex items-center gap-6">
                        <div className="h-16 w-16 rounded-lg overflow-hidden border border-border-glass shrink-0 bg-surface-2">
                          {prop.image ? (
                            <img src={prop.image} alt={prop.title} className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center">
                              <ImageIcon size={20} className="text-text-secondary/40" />
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{prop.title}</h3>
                          <p className="text-sm text-text-secondary">{prop.city} • {prop.priceLabel} • {prop.type}</p>
                          {prop.isFeatured && (
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-primary bg-gold-primary/10 px-2 py-0.5 rounded-full">Featured</span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-all">
                        <button 
                          onClick={() => setEditingProperty(prop)}
                          className="p-2 rounded-lg bg-surface-2 hover:bg-gold-primary hover:text-obsidian transition-all"
                          title="Edit property"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this property?')) {
                              deleteProperty(prop.id);
                            }
                          }}
                          className="p-2 rounded-lg bg-surface-2 hover:bg-accent-rose hover:text-white transition-all"
                          title="Delete property"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : activeTab === 'content' ? (
            <motion.div 
              key="content-tab"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <ContentManager content={content} updateContent={updateContent} />
            </motion.div>
          ) : (
            <motion.div 
              key="inquiries-tab"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <h2 className="text-2xl font-bold mb-6">User Inquiries ({inquiries.length})</h2>
              <div className="grid gap-6">
                {inquiries.length === 0 ? (
                  <div className="glass-panel p-12 text-center rounded-2xl">
                    <MessageSquare size={48} className="mx-auto text-text-secondary/20 mb-4" />
                    <p className="text-text-secondary">No inquiries found yet.</p>
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div key={inq.id} className="glass-panel p-6 rounded-2xl border-l-4 border-l-gold-primary">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-xl mb-1">{inq.name}</h3>
                          <div className="flex gap-4 text-sm text-text-secondary">
                            <span>{inq.email}</span>
                            <span>{inq.phone}</span>
                          </div>
                        </div>
                        <span className="text-xs text-text-secondary bg-surface-2 px-2 py-1 rounded">
                          {new Date(inq.timestamp).toLocaleString()}
                        </span>
                        <button 
                          onClick={() => {
                            if (confirm('Delete this inquiry?')) {
                              deleteInquiry(inq.id);
                            }
                          }}
                          className="ml-4 p-2 rounded-lg bg-surface-2 hover:bg-accent-rose hover:text-white transition-all opacity-50 hover:opacity-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="bg-surface-glass p-4 rounded-lg mb-4 text-sm">
                        <strong className="text-gold-soft block mb-1">Message:</strong>
                        {inq.message}
                      </div>
                      <div className="text-xs font-bold uppercase tracking-widest text-gold-primary">
                        Regarding: {inq.propertyName}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {(isAdding || editingProperty) && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
              onClick={() => { setIsAdding(false); setEditingProperty(null); }}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative glass-panel w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-12 border border-border-glass"
            >
              <PropertyForm 
                key={editingProperty?.id || 'new'}
                property={editingProperty || undefined} 
                onClose={() => { setIsAdding(false); setEditingProperty(null); }}
                onSubmit={async (data) => {
                  if (editingProperty) {
                    await updateProperty({ ...data, id: editingProperty.id });
                  } else {
                    await addProperty(data);
                  }
                  setIsAdding(false);
                  setEditingProperty(null);
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- PROPERTY FORM ---
const DEFAULT_FORM: Omit<Property, 'id'> = {
  title: '',
  type: 'Villa',
  facing: 'N',
  city: 'Chandigarh',
  area: '',
  price: '',
  priceLabel: '',
  description: '',
  features: [],
  image: '',
  vastuScore: 5,
  possession: 'Ready to Move',
  rera: 'RERA-PENDING',
  isFeatured: false,
  lat: 30.7333,
  lng: 76.7794
};

function PropertyForm({ property, onClose, onSubmit }: { 
  property?: Property, 
  onClose: () => void, 
  onSubmit: (data: Omit<Property, 'id'>) => Promise<void> 
}) {
  const [formData, setFormData] = useState<Omit<Property, 'id'>>(
    property ? { ...DEFAULT_FORM, ...property } : { ...DEFAULT_FORM }
  );
  const [featureInput, setFeatureInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      setUploadError('Image too large. Please use an image under 50MB.');
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      // Step 1: Get a signed upload signature from our server (tiny request, no body limit issue)
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const sigRes = await fetch(`${API_URL}/api/upload`);
      if (!sigRes.ok) {
        const sigData = await sigRes.json().catch(() => ({}));
        throw new Error(sigData.error || 'Failed to get upload signature from server.');
      }
      const { signature, timestamp, folder, api_key, cloud_name } = await sigRes.json();

      // Step 2: Upload the raw file DIRECTLY to Cloudinary using FormData
      // This completely bypasses Next.js/Vercel — no body size limits!
      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', api_key);
      formData.append('timestamp', timestamp.toString());
      formData.append('signature', signature);
      formData.append('folder', folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
        { method: 'POST', body: formData }
      );

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.secure_url) {
        throw new Error(uploadData.error?.message || 'Cloudinary upload failed.');
      }

      setFormData(prev => ({ ...prev, image: uploadData.secure_url }));
      setUploadError('');
    } catch (err: any) {
      console.error('Upload error:', err);
      setUploadError(err.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      // Reset the file input so the same file can be re-selected
      if (e.target) e.target.value = '';
    }
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData(prev => ({ ...prev, features: [...prev.features, featureInput.trim()] }));
      setFeatureInput('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({ ...prev, features: prev.features.filter((_, i) => i !== index) }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      alert('Please enter a property title.');
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-gradient">{property ? 'Edit Property' : 'Add New Property'}</h2>
        <button onClick={onClose} className="p-2 hover:bg-surface-2 rounded-full transition-all">
          <XCircle size={24} className="text-text-secondary" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Col - Basics */}
        <div className="space-y-6">
          <div className="grid gap-2">
            <label className="text-sm font-bold text-text-secondary">Property Title *</label>
            <input 
              className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
              value={formData.title}
              onChange={e => setFormData(prev => ({...prev, title: e.target.value}))}
              placeholder="e.g. Skyline Penthouse"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Type</label>
              <select 
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.type}
                onChange={e => setFormData(prev => ({...prev, type: e.target.value as PropertyType}))}
              >
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="Plot">Plot</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Facing</label>
              <select 
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.facing}
                onChange={e => setFormData(prev => ({...prev, facing: e.target.value as FacingDirection}))}
              >
                <option value="N">North</option>
                <option value="E">East</option>
                <option value="W">West</option>
                <option value="S">South</option>
              </select>
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-bold text-text-secondary">City</label>
            <input 
              className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
              value={formData.city}
              onChange={e => setFormData(prev => ({...prev, city: e.target.value}))}
              placeholder="e.g. Chandigarh"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Price Label</label>
              <input 
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.priceLabel}
                onChange={e => setFormData(prev => ({...prev, priceLabel: e.target.value}))}
                placeholder="e.g. ₹2.5 Cr"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Price (₹ numeric)</label>
              <input 
                type="number"
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.price}
                onChange={e => setFormData(prev => ({...prev, price: e.target.value}))}
                placeholder="e.g. 25000000"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-bold text-text-secondary">Area (sqft)</label>
            <input 
              className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
              value={formData.area}
              onChange={e => setFormData(prev => ({...prev, area: e.target.value}))}
              placeholder="e.g. 2,400 sqft"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Possession</label>
              <input 
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.possession}
                onChange={e => setFormData(prev => ({...prev, possession: e.target.value}))}
                placeholder="e.g. Ready to Move"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">RERA Number</label>
              <input 
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.rera}
                onChange={e => setFormData(prev => ({...prev, rera: e.target.value}))}
                placeholder="e.g. RERA-PB-2024-001"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-bold text-text-secondary">Description</label>
            <textarea 
              className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-gold-primary resize-none text-white"
              value={formData.description}
              onChange={e => setFormData(prev => ({...prev, description: e.target.value}))}
              placeholder="Tell something about the property..."
            />
          </div>
        </div>

        {/* Right Col - Media & Features */}
        <div className="space-y-6">
          <div className="grid gap-2">
            <label className="text-sm font-bold text-text-secondary">Property Image</label>
            <div className="relative h-48 rounded-2xl border-2 border-dashed border-border-glass bg-surface-1 overflow-hidden group cursor-pointer">
              {uploading ? (
                <div className="flex flex-col items-center justify-center h-full">
                  <Loader2 size={32} className="text-gold-primary animate-spin mb-2" />
                  <span className="text-xs text-text-secondary">Uploading to Cloudinary...</span>
                </div>
              ) : formData.image ? (
                <>
                  <img src={formData.image} alt="Property" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-obsidian/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <span className="text-sm font-bold">Click to Change Image</span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full">
                  <ImageIcon size={32} className="text-text-secondary mb-2" />
                  <span className="text-xs text-text-secondary">Click to upload image (max 15MB)</span>
                </div>
              )}
              <input 
                type="file" 
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
                disabled={uploading}
              />
            </div>
            {uploadError && (
              <p className="text-accent-rose text-xs font-medium">{uploadError}</p>
            )}
            <div className="grid gap-2">
              <label className="text-xs font-bold text-text-secondary">Or paste an image URL:</label>
              <input 
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-gold-primary text-white"
                value={formData.image}
                onChange={e => setFormData(prev => ({...prev, image: e.target.value}))}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-bold text-text-secondary">Features / Tags</label>
            <div className="flex gap-2">
              <input 
                className="flex-grow bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={featureInput}
                onChange={e => setFeatureInput(e.target.value)}
                placeholder="e.g. Private Gym"
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addFeature())}
              />
              <button 
                type="button"
                onClick={addFeature}
                className="px-4 bg-gold-primary text-obsidian rounded-xl font-bold hover:scale-105 transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.features.map((feature, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-2 border border-border-glass text-xs font-medium">
                  {feature}
                  <button type="button" onClick={() => removeFeature(i)} className="text-accent-rose hover:scale-110 transition-all">
                    <XCircle size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-surface-1 border border-border-glass p-4 rounded-xl">
              <input 
                type="checkbox" 
                id="isFeatured"
                checked={!!formData.isFeatured}
                onChange={e => setFormData(prev => ({...prev, isFeatured: e.target.checked}))}
                className="w-5 h-5 accent-gold-primary"
              />
              <label htmlFor="isFeatured" className="text-sm font-bold cursor-pointer">Featured Listing</label>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Vastu Score (1–5)</label>
              <input 
                type="number" min="1" max="5" step="0.1"
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.vastuScore}
                onChange={e => setFormData(prev => ({...prev, vastuScore: parseFloat(e.target.value) || 0}))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Latitude</label>
              <input 
                type="number" step="0.00000001"
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.lat ?? ''}
                onChange={e => setFormData(prev => ({...prev, lat: e.target.value ? parseFloat(e.target.value) : undefined}))}
                placeholder="e.g. 30.7333"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-bold text-text-secondary">Longitude</label>
              <input 
                type="number" step="0.00000001"
                className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
                value={formData.lng ?? ''}
                onChange={e => setFormData(prev => ({...prev, lng: e.target.value ? parseFloat(e.target.value) : undefined}))}
                placeholder="e.g. 76.7794"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-border-glass flex gap-4">
        <Button 
          type="button"
          onClick={handleSubmit} 
          className="flex-grow py-6 text-lg"
          disabled={submitting || uploading}
        >
          {submitting ? (
            <><Loader2 size={18} className="animate-spin mr-2" />{property ? 'Saving Changes...' : 'Publishing...'}</>
          ) : (
            property ? 'Save Changes' : 'Publish Property'
          )}
        </Button>
        <button 
          type="button"
          onClick={onClose}
          className="px-8 py-3 rounded-xl bg-surface-2 border border-border-glass text-text-secondary hover:text-white transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// --- CONTENT MANAGER ---
function ContentManager({ content, updateContent }: { content: Record<string, string>, updateContent: (c: Record<string, string>) => Promise<void> }) {
  const [localContent, setLocalContent] = useState<Record<string, string>>(content || {});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => { setLocalContent(content || {}); }, [content]);

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    try {
      await updateContent(localContent);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      alert('Failed to save content. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (key: string, file: File) => {
    if (file.size > 50 * 1024 * 1024) {
      alert('Image too large. Please use an image under 50MB.');
      return;
    }

    try {
      // Step 1: Get signed upload credentials from server (tiny request)
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const sigRes = await fetch(`${API_URL}/api/upload`);
      if (!sigRes.ok) {
        const d = await sigRes.json().catch(() => ({}));
        throw new Error(d.error || 'Failed to get upload credentials.');
      }
      const { signature, timestamp, folder, api_key, cloud_name } = await sigRes.json();

      // Step 2: Upload raw file directly to Cloudinary — no Next.js body limit hit!
      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', api_key);
      formData.append('timestamp', timestamp.toString());
      formData.append('signature', signature);
      formData.append('folder', folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
        { method: 'POST', body: formData }
      );
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.secure_url) {
        throw new Error(uploadData.error?.message || 'Cloudinary upload failed.');
      }

      setLocalContent(prev => ({ ...prev, [key]: uploadData.secure_url }));
    } catch (err: any) {
      alert('Image upload failed: ' + (err.message || 'Unknown error'));
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center bg-surface-1 p-6 rounded-2xl border border-border-glass sticky top-24 z-30">
        <div>
          <h2 className="text-2xl font-bold">Content Architecture</h2>
          <p className="text-sm text-text-secondary">Modify any text visible on the website globally.</p>
        </div>
        <div className="flex gap-4">
          <Button onClick={handleSave} className="px-8 shadow-[0_0_15px_rgba(201,168,76,0.3)]" disabled={saving}>
            {saving ? (
              <><Loader2 size={16} className="animate-spin mr-2" />Saving...</>
            ) : success ? (
              <><CheckCircle2 size={16} className="mr-2 text-green-400" />Published!</>
            ) : (
              'Publish Changes'
            )}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gold-primary border-b border-border-glass pb-2">Hero Section</h3>
          <ContentInput label="Title Part 1" contentKey="hero_title_1" val={localContent['hero_title_1'] ?? "Find Direction,"} set={setLocalContent} />
          <ContentInput label="Title Part 2" contentKey="hero_title_2" val={localContent['hero_title_2'] ?? "Find Your Dream Home"} set={setLocalContent} />
          <ContentInput label="Description" contentKey="hero_desc" val={localContent['hero_desc'] ?? "Navigate the future of real estate. Experience properties perfectly aligned with universal elements through advanced spatial computing and neon aesthetics."} set={setLocalContent} isTextArea />
          <ContentInput label="Scan Button" contentKey="hero_btn_scan" val={localContent['hero_btn_scan'] ?? "Scan Portfolio"} set={setLocalContent} />
          <ContentInput label="Browse Button" contentKey="hero_btn_browse" val={localContent['hero_btn_browse'] ?? "Browse All Inventory"} set={setLocalContent} />
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gold-primary border-b border-border-glass pb-2">Welcome Section</h3>
          <ContentInput label="Badge" contentKey="welcome_badge" val={localContent['welcome_badge'] ?? "Welcome to the Future"} set={setLocalContent} />
          <ContentInput label="Title Top" contentKey="welcome_title_1" val={localContent['welcome_title_1'] ?? "Welcome"} set={setLocalContent} />
          <ContentInput label="Title Glowing Bottom" contentKey="welcome_title_2" val={localContent['welcome_title_2'] ?? "Perfect Harmony"} set={setLocalContent} />
          <ContentInput label="Description paragraph" contentKey="welcome_desc" val={localContent['welcome_desc'] ?? "We believe that a home is more than just square footage. It's a spatial anchor that shapes your daily energy."} set={setLocalContent} isTextArea />
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gold-primary border-b border-border-glass pb-2">Footer Options</h3>
          <ContentInput label="Address" contentKey="footer_address" val={localContent['footer_address'] ?? "Sector 17 Plaza, City Centre, Chandigarh 160017"} set={setLocalContent} />
          <ContentInput label="Phone" contentKey="footer_phone" val={localContent['footer_phone'] ?? "+91 98765 43210"} set={setLocalContent} />
          <ContentInput label="Email" contentKey="footer_email" val={localContent['footer_email'] ?? "concierge@choudharyproperties.com"} set={setLocalContent} />
          <ContentInput label="Description" contentKey="footer_desc" val={localContent['footer_desc'] ?? "Cinematic luxury real estate curated by Vastu principles..."} set={setLocalContent} isTextArea />
          <ContentInput label="Copyright string" contentKey="footer_copyright" val={localContent['footer_copyright'] ?? "Choudhary Properties. All rights reserved."} set={setLocalContent} />
        </div>
      </div>
    </div>
  );
}

// --- CONTENT INPUT HELPER ---
function ContentInput({ label, contentKey, val, set, isTextArea = false }: { 
  label: string, 
  contentKey: string, 
  val: string, 
  set: React.Dispatch<React.SetStateAction<Record<string, string>>>, 
  isTextArea?: boolean 
}) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-bold text-text-secondary">{label}</label>
      {isTextArea ? (
        <textarea 
          className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 min-h-24 focus:outline-none focus:border-gold-primary resize-none text-white"
          value={val}
          onChange={(e) => set(prev => ({...prev, [contentKey]: e.target.value}))}
        />
      ) : (
        <input 
          className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary text-white"
          value={val}
          onChange={(e) => set(prev => ({...prev, [contentKey]: e.target.value}))}
        />
      )}
    </div>
  );
}
