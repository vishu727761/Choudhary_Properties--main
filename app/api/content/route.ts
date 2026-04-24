import { NextResponse } from 'next/server';
import { query } from '@/lib/data-service';

const ensureTableExists = async () => {
    await query(`
        CREATE TABLE IF NOT EXISTS website_content (
            content_key VARCHAR(255) PRIMARY KEY,
            content_value LONGTEXT
        );
    `);
};

export async function GET() {
    try {
        await ensureTableExists();
        const results = await query('SELECT * FROM website_content') as {content_key: string, content_value: string}[];
        const contentMap: Record<string, string> = {};
        for (const row of results) {
            contentMap[row.content_key] = row.content_value;
        }
        return NextResponse.json(contentMap);
    } catch (error: any) {
        console.error('GET /api/content error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        await ensureTableExists();
        const contentUpdates: Record<string, string> = await request.json();

        if (!contentUpdates || typeof contentUpdates !== 'object') {
            return NextResponse.json({ error: 'Invalid content payload' }, { status: 400 });
        }

        for (const [key, value] of Object.entries(contentUpdates)) {
            // Use INSERT ... ON DUPLICATE KEY UPDATE with explicit alias (MySQL 8.0.20+ compatible)
            // Avoids deprecated VALUES() function
            await query(
                `INSERT INTO website_content (content_key, content_value) VALUES (?, ?)
                 ON DUPLICATE KEY UPDATE content_value = ?`,
                [key, value, value]
            );
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('POST /api/content error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
