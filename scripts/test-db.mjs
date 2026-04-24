import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

async function test() {
  console.log('Testing connection to:', process.env.DB_HOST, 'Port:', process.env.DB_PORT);
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 20000
    });
    console.log('Success!');
    await connection.end();
  } catch (err) {
    console.error('Connection failed:', err);
  }
}

test();
