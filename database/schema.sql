-- Create database (uncomment if needed)
-- CREATE DATABASE IF NOT EXISTS taskapp_db;
-- USE taskapp_db;

-- Users table schema
-- Matches structure similar to dummyjson.com/users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  gender ENUM('male', 'female', 'other') DEFAULT 'other',
  image VARCHAR(255),
  birthdate DATE,
  phone VARCHAR(50),
  company VARCHAR(255),
  role VARCHAR(100),
  country VARCHAR(100),
  city VARCHAR(100),
  street VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username),
  INDEX idx_country (country)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
