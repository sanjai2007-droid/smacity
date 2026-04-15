const { Pool } = require('pg');
require('dotenv').config();

// MOCK Database configuration for now
// To connect to a real DB, uncomment the Pool setup and provide correct env vars.

/*
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'smart_city_db',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

module.exports = pool;
*/

// Mock exported object to prevent crash out of the box
module.exports = {
  query: (text, params) => {
    console.log('Mock DB Query:', text, params);
    return Promise.resolve({ rows: [] });
  }
};
