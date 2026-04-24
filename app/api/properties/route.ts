import { NextResponse } from 'next/server';
import { getProperties, query } from '@/lib/data-service';

export async function GET() {
  try {
    const properties = await getProperties();
    return NextResponse.json(properties);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      id, title, type, facing, city, area, price, priceLabel, 
      description, features = [], image, vastuScore, possession, rera, isFeatured, lat, lng
    } = body;

    if (!id || !title) {
      return NextResponse.json({ error: 'ID and Title are required fields.' }, { status: 400 });
    }

    const sql = `
      INSERT INTO properties 
      (id, title, type, facing, city, area, price, priceLabel, description, features, image, vastuScore, possession, rera, isFeatured, lat, lng)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    await query(sql, [
      id, 
      title || '', 
      type || 'Villa', 
      facing || 'N', 
      city || 'Chandigarh', 
      area || '', 
      parseInt(String(price)) || 0, 
      priceLabel || '', 
      description || '', 
      JSON.stringify(Array.isArray(features) ? features : []), 
      image || '', 
      parseFloat(String(vastuScore)) || 0, 
      possession || '', 
      rera || '', 
      isFeatured ? 1 : 0,
      lat ? parseFloat(String(lat)) : null, 
      lng ? parseFloat(String(lng)) : null
    ]);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('POST /api/properties error:', error);
    // Handle duplicate entry gracefully
    if (error.code === 'ER_DUP_ENTRY' || (error.message && error.message.includes('Duplicate entry'))) {
      return NextResponse.json({ error: 'A property with this ID already exists.' }, { status: 409 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
