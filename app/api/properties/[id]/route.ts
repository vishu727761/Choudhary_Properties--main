import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    if (!id) {
      return NextResponse.json({ error: 'Property ID is required.' }, { status: 400 });
    }

    const body = await request.json();
    const { 
      title, type, facing, city, area, price, priceLabel, 
      description, features = [], image, vastuScore, possession, rera, isFeatured, lat, lng
    } = body;

    const sql = `
      UPDATE properties 
      SET title=?, type=?, facing=?, city=?, area=?, price=?, priceLabel=?, 
          description=?, features=?, image=?, vastuScore=?, possession=?, rera=?, isFeatured=?, lat=?, lng=?
      WHERE id=?
    `;
    
    const result = await query(sql, [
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
      lng ? parseFloat(String(lng)) : null,
      id
    ]) as any;

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('PUT /api/properties/[id] error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    if (!id) {
      return NextResponse.json({ error: 'Property ID is required.' }, { status: 400 });
    }

    const result = await query('DELETE FROM properties WHERE id = ?', [id]) as any;

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('DELETE /api/properties/[id] error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
