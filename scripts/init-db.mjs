import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const properties = [
  {
    id: 'prop-1',
    title: 'The Kubera Villa',
    type: 'Villa',
    facing: 'N',
    city: 'Chandigarh',
    area: '4,500',
    price: '120000000',
    priceLabel: '₹12.0 Cr',
    description: 'A spectacular north-facing luxury villa offering uninterrupted panoramic views. Features a grand entrance bringing immense prosperity.',
    features: ['Private Pool', 'Home Theater', 'Smart Home', 'Vastu Compliant'],
    image: 'https://images.unsplash.com/photo-1613490908653-b4cf43361e60?auto=format&fit=crop&q=80',
    vastuScore: 5,
    possession: 'Ready to Move',
    rera: 'RERA-MUM-001',
    isFeatured: true,
    lat: 30.7333,
    lng: 76.7794
  },
  {
    id: 'prop-2',
    title: 'Aura Heights',
    type: 'Apartment',
    facing: 'N',
    city: 'Chandigarh',
    area: '2,200',
    price: '35000000',
    priceLabel: '₹3.5 Cr',
    description: 'Premium north-facing high-rise apartment in the heart of the city. Maximizes diffused natural light throughout the day.',
    features: ['Concierge', 'Sky Deck', 'Gymnasium', 'Italian Marble'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80',
    vastuScore: 4.5,
    possession: 'Dec 2024',
    rera: 'RERA-BLR-045',
    lat: 30.7450,
    lng: 76.7850
  },
  {
    id: 'prop-3',
    title: 'Northern Greens',
    type: 'Plot',
    facing: 'N',
    city: 'Chandigarh',
    area: '5,000',
    price: '50000000',
    priceLabel: '₹5.0 Cr',
    description: 'A premium north-facing plot in a gated community. The perfect canvas to build your dream home honoring Vastu principles.',
    features: ['Gated Security', 'Clubhouse', 'Underground cabling', 'Park facing'],
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80',
    vastuScore: 5,
    possession: 'Immediate',
    rera: 'RERA-HYD-092',
    lat: 30.7550,
    lng: 76.7950
  },
  {
    id: 'prop-4',
    title: 'Surya Signature',
    type: 'Villa',
    facing: 'E',
    city: 'Chandigarh',
    area: '3,800',
    price: '85000000',
    priceLabel: '₹8.5 Cr',
    description: 'Wake up to the golden morning rays in this east-facing architectural masterpiece. Designed for optimal positive energy flow.',
    features: ['Courtyard', 'Solar Powered', 'Infinity Pool', 'Terrace Garden'],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
    vastuScore: 5,
    possession: 'Ready to Move',
    rera: 'RERA-PUN-112',
    isFeatured: true,
    lat: 30.7650,
    lng: 76.8050
  },
  {
    id: 'prop-5',
    title: 'Dawn Residences',
    type: 'Apartment',
    facing: 'E',
    city: 'Chandigarh',
    area: '1,800',
    price: '42000000',
    priceLabel: '₹4.2 Cr',
    description: 'Luxurious east-facing apartments offering stunning sunrise views over the city skyline. Perfect blend of modern luxury and Vastu.',
    features: ['Sea View', 'Valet Parking', 'Spa', 'Lounge'],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80',
    vastuScore: 4.8,
    possession: 'Mar 2025',
    rera: 'RERA-MUM-204'
  },
  {
    id: 'prop-6',
    title: 'Eastern Meadows',
    type: 'Plot',
    facing: 'E',
    city: 'Chandigarh',
    area: '2,400',
    price: '18000000',
    priceLabel: '₹1.8 Cr',
    description: 'Prime east-facing plot located in a serene suburban layout. Excellent potential for a radiant and energizing home.',
    features: ['Vaastu Compliant', 'Lake View', 'Club Access', 'Clear Title'],
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80',
    vastuScore: 4.9,
    possession: 'Immediate',
    rera: 'RERA-CHN-301'
  },
  {
    id: 'prop-7',
    title: 'Twilight Estate',
    type: 'Villa',
    facing: 'W',
    city: 'Chandigarh',
    area: '6,200',
    price: '150000000',
    priceLabel: '₹15.0 Cr',
    description: 'A grandiose west-facing estate perfect for social gatherings. Enjoy spectacular sunset views every evening.',
    features: ['Wine Cellar', 'Party Lawn', 'Guest House', 'Home Automation'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
    vastuScore: 4.2,
    possession: 'Ready to Move',
    rera: 'RERA-DEL-042',
    isFeatured: true
  },
  {
    id: 'prop-8',
    title: 'Zenith Towers',
    type: 'Apartment',
    facing: 'W',
    city: 'Chandigarh',
    area: '2,600',
    price: '48000000',
    priceLabel: '₹4.8 Cr',
    description: 'Spacious west-facing luxury duplex offering deep grounding energy. Thoughtfully designed to optimize Vastu principles.',
    features: ['Duplex', 'Private Elevator', 'Business Center', 'Pet Park'],
    image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&q=80',
    vastuScore: 4.5,
    possession: 'Jun 2025',
    rera: 'RERA-BLR-088'
  },
  {
    id: 'prop-9',
    title: 'Sunset Views',
    type: 'Plot',
    facing: 'W',
    city: 'Chandigarh',
    area: '3,000',
    price: '21000000',
    priceLabel: '₹2.1 Cr',
    description: 'Corner west-facing plot offering immense potential. Ideal for building a warm, socializing-centric home architecture.',
    features: ['Corner Plot', 'Wider road', 'Commercial accessible', 'Approved Layout'],
    image: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80',
    vastuScore: 4.0,
    possession: 'Immediate',
    rera: 'RERA-PUN-019'
  },
  {
    id: 'prop-10',
    title: 'The Onyx Citadel',
    type: 'Villa',
    facing: 'S',
    city: 'Chandigarh',
    area: '5,500',
    price: '110000000',
    priceLabel: '₹11.0 Cr',
    description: 'A bold, south-facing luxury citadel curated for visionaries. Designed to bring resolute protection and immense business success.',
    features: ['Bulletproof Glass', 'Helipad Access', 'Cinema Room', 'Fortified Security'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
    vastuScore: 4.7,
    possession: 'Oct 2024',
    rera: 'RERA-HYD-555',
    isFeatured: true
  },
  {
    id: 'prop-11',
    title: 'Crimson Lofts',
    type: 'Apartment',
    facing: 'S',
    city: 'Chandigarh',
    area: '1,500',
    price: '32000000',
    priceLabel: '₹3.2 Cr',
    description: 'Trendy south-facing loft apartments in the commercial hub. Perfect for young industrialists and bold personalities.',
    features: ['Rooftop Pool', 'Smart Access', 'Co-working tech', 'Cafeteria'],
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80',
    vastuScore: 4.1,
    possession: 'Ready to Move',
    rera: 'RERA-MUM-777'
  },
  {
    id: 'prop-12',
    title: 'Southern Reserve',
    type: 'Plot',
    facing: 'S',
    city: 'Chandigarh',
    area: '4,000',
    price: '28000000',
    priceLabel: '₹2.8 Cr',
    description: 'A large south-facing plot in an industrial-adjacent luxury layout. The right Vastu treatment here guarantees unmatched success.',
    features: ['Industrial Zone adjacent', 'High Compound', 'Broad Road', 'Premium Enclave'],
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80',
    vastuScore: 4.4,
    possession: 'Immediate',
    rera: 'RERA-CHN-999'
  }
];

async function init() {
  let connection;
  try {
    // 1. Connect directly to the database if port is specified
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 30000
    });

    console.log(`Connected to MySQL server on database ${process.env.DB_NAME}.`);

    // OR update: we'll drop and recreate for the seed script to ensure schema matches
    await connection.query('DROP TABLE IF EXISTS properties;');
    
    // 2. Create properties table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS properties (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        type VARCHAR(50),
        facing VARCHAR(5),
        city VARCHAR(100),
        area VARCHAR(50),
        price BIGINT,
        priceLabel VARCHAR(50),
        description TEXT,
        features JSON,
        image VARCHAR(500),
        vastuScore FLOAT,
        possession VARCHAR(100),
        rera VARCHAR(100),
        isFeatured BOOLEAN DEFAULT FALSE,
        lat DECIMAL(10, 8),
        lng DECIMAL(11, 8),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await connection.query(createTableQuery);
    console.log('Properties table ensured.');

    // 2.5 Create inquiries table
    const createInquiriesTableQuery = `
      CREATE TABLE IF NOT EXISTS inquiries (
        id VARCHAR(50) PRIMARY KEY,
        propertyId VARCHAR(50),
        propertyName VARCHAR(255),
        name VARCHAR(255),
        email VARCHAR(255),
        phone VARCHAR(20),
        message TEXT,
        timestamp BIGINT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await connection.query(createInquiriesTableQuery);
    console.log('Inquiries table ensured.');

    // 3. Seed properties
    console.log('Seeding properties...');
    for (const prop of properties) {
      const insertQuery = `
        INSERT INTO properties 
        (id, title, type, facing, city, area, price, priceLabel, description, features, image, vastuScore, possession, rera, isFeatured, lat, lng)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        title=VALUES(title), type=VALUES(type), facing=VALUES(facing), city=VALUES(city), area=VALUES(area), 
        price=VALUES(price), priceLabel=VALUES(priceLabel), description=VALUES(description), 
        features=VALUES(features), image=VALUES(image), vastuScore=VALUES(vastuScore), 
        possession=VALUES(possession), rera=VALUES(rera), isFeatured=VALUES(isFeatured),
        lat=VALUES(lat), lng=VALUES(lng);
      `;
      
      const values = [
        prop.id, prop.title, prop.type, prop.facing, prop.city, prop.area, 
        parseInt(prop.price), prop.priceLabel, prop.description, 
        JSON.stringify(prop.features), prop.image, prop.vastuScore, 
        prop.possession, prop.rera, prop.isFeatured || false,
        prop.lat || null, prop.lng || null
      ];
      
      await connection.query(insertQuery, values);
    }

    console.log('Database initialized successfully!');
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    if (connection) await connection.end();
  }
}

init();
