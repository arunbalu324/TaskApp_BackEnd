/**
 * Database Setup Helper Script
 * 
 * This script helps initialize the database by:
 * 1. Creating the database if it doesn't exist
 * 2. Creating the users table
 * 3. Seeding with sample data
 * 
 * Usage: node scripts/setup-db.js
 * 
 * Note: Make sure your .env file is configured correctly
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const DB_CONFIG = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  multipleStatements: true
};

const DB_NAME = process.env.DB_NAME || 'taskapp_db';

async function setupDatabase() {
  let connection;
  
  try {
    console.log('Connecting to MySQL server...');
    connection = await mysql.createConnection(DB_CONFIG);
    console.log('✓ Connected to MySQL server');

    // Create database if it doesn't exist
    console.log(`Creating database '${DB_NAME}' if it doesn't exist...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    console.log(`✓ Database '${DB_NAME}' ready`);

    // Use the database
    await connection.query(`USE \`${DB_NAME}\``);

    // Read and execute schema
    console.log('Creating users table...');
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
    await connection.query(schemaSQL);
    console.log('✓ Users table created');

    // Read and execute seed data
    console.log('Seeding users table...');
    const seedPath = path.join(__dirname, '../database/seed.sql');
    const seedSQL = fs.readFileSync(seedPath, 'utf8');
    await connection.query(seedSQL);
    console.log('✓ Users table seeded');

    // Verify data
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM users');
    console.log(`✓ Database setup complete! ${rows[0].count} users inserted.`);

  } catch (error) {
    console.error('✗ Error setting up database:', error.message);
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('  → Check your DB_USER and DB_PASSWORD in .env file');
    } else if (error.code === 'ECONNREFUSED') {
      console.error('  → Make sure MySQL server is running');
    }
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('✓ Database connection closed');
    }
  }
}

// Run setup
setupDatabase();
