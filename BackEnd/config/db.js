import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // ← change to false first to test connection
  },
  connectionTimeoutMillis: 10000,  // 10 seconds to establish connection
  idleTimeoutMillis:       30000,  // 30 seconds before idle client is closed
  max:                     10,     // max pool size
});

// Test connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Connection error:', err.message);
    console.error('Details:', err);
  } else {
    console.log('✅ PostgreSQL connected');
    release();
  }
});

export default pool;