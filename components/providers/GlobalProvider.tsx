"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property } from '@/lib/types';
import { properties as initialProperties } from '@/lib/data/properties';

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyName: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: number;
}

interface GlobalState {
  properties: Property[];
  inquiries: Inquiry[];
  isLoading: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredProperties: Property[];
  content: Record<string, string>;
  updateContent: (newContent: Record<string, string>) => Promise<void>;
  addProperty: (property: Omit<Property, 'id'>) => Promise<void>;
  updateProperty: (property: Property) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'timestamp'>) => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
}

const GlobalContext = createContext<GlobalState | undefined>(undefined);

export function GlobalProvider({ 
  children, 
  initialProperties: serverProperties,
  initialInquiries: serverInquiries,
  initialContent
}: { 
  children: React.ReactNode,
  initialProperties?: Property[],
  initialInquiries?: Inquiry[],
  initialContent?: Record<string, string>
}) {
  const [properties, setProperties] = useState<Property[]>(serverProperties || initialProperties);
  const [inquiries, setInquiries] = useState<Inquiry[]>(serverInquiries || []);
  const [content, setContent] = useState<Record<string, string>>(initialContent || {});
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fetch data from API on mount
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
        const [propsRes, inqRes, contentRes] = await Promise.all([
          fetch(`${API_URL}/api/properties`),
          fetch(`${API_URL}/api/inquiries`),
          fetch(`${API_URL}/api/content`)
        ]);

        if (propsRes.ok) {
          const propsData = await propsRes.json();
          if (propsData && Array.isArray(propsData) && propsData.length > 0) {
            setProperties(propsData);
          }
        }

        if (inqRes.ok) {
          const inqData = await inqRes.json();
          if (inqData && Array.isArray(inqData)) {
            setInquiries(inqData);
          }
        }

        if (contentRes.ok) {
          const contentData = await contentRes.json();
          if (contentData && typeof contentData === 'object') {
            setContent(contentData);
          }
        }
      } catch (error) {
        console.error('Failed to fetch data from database:', error);
        // On error, we keep the initialProperties (fallback)
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const addProperty = async (newProp: Omit<Property, 'id'>) => {
    const property: Property = {
      ...newProp,
      id: `prop-${Date.now()}`,
    };

    // Optimistic update
    setProperties(prev => [property, ...prev]);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${API_URL}/api/properties`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(property),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }
    } catch (error: any) {
      console.error(error);
      // Revert optimistic update on failure
      setProperties(prev => prev.filter(p => p.id !== property.id));
      alert('Failed to save property: ' + error.message);
      throw error; // Re-throw so the form knows it failed
    }
  };

  const updateProperty = async (updatedProp: Property) => {
    const originalProp = properties.find(p => p.id === updatedProp.id);
    
    // Optimistic update
    setProperties(prev => prev.map(p => p.id === updatedProp.id ? updatedProp : p));

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${API_URL}/api/properties/${updatedProp.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProp),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }
    } catch (error: any) {
      console.error(error);
      // Revert on failure
      if (originalProp) {
        setProperties(prev => prev.map(p => p.id === updatedProp.id ? originalProp : p));
      }
      alert('Failed to update property: ' + error.message);
      throw error;
    }
  };

  const deleteProperty = async (id: string) => {
    const propertyToDelete = properties.find(p => p.id === id);
    
    // Optimistic update
    setProperties(prev => prev.filter(p => p.id !== id));

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${API_URL}/api/properties/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }
    } catch (error: any) {
      console.error(error);
      // Revert on failure
      if (propertyToDelete) {
        setProperties(prev => [propertyToDelete, ...prev]);
      }
      alert('Failed to delete property: ' + error.message);
    }
  };

  const addInquiry = async (inquiryData: Omit<Inquiry, 'id' | 'timestamp'>) => {
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: `inq-${Date.now()}`,
      timestamp: Date.now(),
    };

    // Optimistic update
    setInquiries(prev => [newInquiry, ...prev]);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${API_URL}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInquiry),
      });

      if (!res.ok) throw new Error('Failed to save inquiry');
    } catch (error) {
      console.error(error);
      // Revert on failure
      setInquiries(prev => prev.filter(i => i.id !== newInquiry.id));
      alert('Failed to send inquiry to database.');
    }
  };

  const deleteInquiry = async (id: string) => {
    const inquiryToDelete = inquiries.find(i => i.id === id);
    setInquiries(prev => prev.filter(i => i.id !== id));

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${API_URL}/api/inquiries/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }
    } catch (error: any) {
      console.error(error);
      if (inquiryToDelete) {
        setInquiries(prev => [inquiryToDelete, ...prev]);
      }
      alert('Failed to delete inquiry: ' + error.message);
    }
  };

  return (
    <GlobalContext.Provider value={{
      properties,
      inquiries,
      addProperty,
      updateProperty,
      deleteProperty,
      addInquiry,
      deleteInquiry,
      isLoading,
      searchTerm,
      setSearchTerm,
      filteredProperties,
      content,
      updateContent: async (newContent) => {
        const previousContent = content;
        // Optimistic update
        setContent(prev => ({ ...prev, ...newContent }));
        try {
          const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
          const res = await fetch(`${API_URL}/api/content`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newContent),
          });
          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            // Revert optimistic update
            setContent(previousContent);
            throw new Error(errData.error || `Server error: ${res.status}`);
          }
        } catch (error: any) {
          // Revert optimistic update on network error
          setContent(previousContent);
          throw error;
        }
      }
    }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobalState() {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error('useGlobalState must be used within a GlobalProvider');
  }
  return context;
}
