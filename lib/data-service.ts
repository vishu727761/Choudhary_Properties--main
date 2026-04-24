import { query } from './db';
import { Property } from './types';

export { query };

export async function getProperties(): Promise<Property[]> {
  try {
    const results = await query('SELECT * FROM properties ORDER BY created_at DESC');
    return (results as any[]).map(prop => ({
      ...prop,
      // MySQL returns price as number; types.ts defines it as string
      price: prop.price !== undefined ? String(prop.price) : '',
      features: typeof prop.features === 'string' ? JSON.parse(prop.features) : (prop.features || []),
      vastuScore: prop.vastuScore !== undefined ? parseFloat(prop.vastuScore) : 0,
      isFeatured: !!prop.isFeatured,
      lat: prop.lat !== null && prop.lat !== undefined ? parseFloat(prop.lat) : undefined,
      lng: prop.lng !== null && prop.lng !== undefined ? parseFloat(prop.lng) : undefined
    }));
  } catch (error) {
    console.error('Error fetching properties:', error);
    return [];
  }
}

export async function getInquiries() {
  try {
    const results = await query('SELECT * FROM inquiries ORDER BY timestamp DESC');
    return results as any[];
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return [];
  }
}

export async function getContent(): Promise<Record<string, string>> {
  try {
    await query(`
        CREATE TABLE IF NOT EXISTS website_content (
            content_key VARCHAR(255) PRIMARY KEY,
            content_value TEXT
        );
    `);
    const results = await query('SELECT * FROM website_content') as {content_key: string, content_value: string}[];
    const contentMap: Record<string, string> = {};
    for(const row of results) {
        contentMap[row.content_key] = row.content_value;
    }
    return contentMap;
  } catch (error) {
    console.error('Error fetching content:', error);
    return {};
  }
}
