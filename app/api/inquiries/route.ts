import { NextResponse } from 'next/server';
import { getInquiries, query } from '@/lib/data-service';
import { sendWhatsAppNotification } from '@/lib/whatsapp';

export async function GET() {
  try {
    const inquiries = await getInquiries();
    return NextResponse.json(inquiries);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, propertyId, propertyName, name, email, phone, message, timestamp } = body;

    const sql = `
      INSERT INTO inquiries 
      (id, propertyId, propertyName, name, email, phone, message, timestamp)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    await query(sql, [id, propertyId, propertyName, name, email, phone, message, timestamp]);

    // Send WhatsApp notification in the background
    await sendWhatsAppNotification({
      name,
      phone,
      propertyName,
      message
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
