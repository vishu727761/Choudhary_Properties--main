import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

// GET: Returns a signed upload signature so the browser can upload directly to Cloudinary
// This completely bypasses Next.js body size limits & Vercel's 4.5MB payload cap
export async function GET() {
    const cloud_name = process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    cloudinary.config({
        cloud_name: cloud_name,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    if (!process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        return NextResponse.json({ error: 'Cloudinary is not configured on the server.' }, { status: 500 });
    }

    try {
        const timestamp = Math.round(new Date().getTime() / 1000);
        const folder = 'choudhary_properties';
        
        const signature = cloudinary.utils.api_sign_request(
            { timestamp, folder },
            process.env.CLOUDINARY_API_SECRET!
        );

        return NextResponse.json({
            signature,
            timestamp,
            folder,
            api_key: process.env.CLOUDINARY_API_KEY,
            cloud_name: cloud_name,
        });
    } catch (error: any) {
        console.error('Cloudinary sign error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// POST: Kept as legacy fallback for small images only (< 4MB)
export async function POST(request: Request) {
    const cloud_name = process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    cloudinary.config({
        cloud_name: cloud_name,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

    try {
        const body = await request.json();
        const { image } = body;

        if (!image) {
            return NextResponse.json({ error: 'No image provided' }, { status: 400 });
        }

        const uploadResult = await cloudinary.uploader.upload(image, {
            folder: 'choudhary_properties',
            resource_type: 'auto',
        });

        return NextResponse.json({ url: uploadResult.secure_url });
    } catch (error: any) {
        console.error('Cloudinary upload error:', error);
        return NextResponse.json({ error: error.message || 'Upload failed' }, { status: 500 });
    }
}
