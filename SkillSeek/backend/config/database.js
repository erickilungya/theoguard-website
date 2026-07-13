const { Pool } = require('pg');
require('dotenv').config();

// PostgreSQL connection pool
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'skillseek',
  password: process.env.DB_PASSWORD || 'your_password_here',
  port: process.env.DB_PORT || 5432,
});

// Test database connection
const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ PostgreSQL Connected successfully');
    client.release();
    return pool;
  } catch (error) {
    console.error('❌ PostgreSQL Connection Error:', error.message);
    console.error('💡 Please check your PostgreSQL credentials in .env');
    process.exit(1);
  }
};

// Query helper
const query = (text, params) => pool.query(text, params);

module.exports = { pool, connectDB, query };