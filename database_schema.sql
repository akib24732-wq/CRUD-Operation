-- Matrimonial Biodata Database Schema

CREATE DATABASE IF NOT EXISTS matrimonial_biodata;
USE matrimonial_biodata;

CREATE TABLE IF NOT EXISTS biodata (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    date_of_birth DATE NOT NULL,
    height VARCHAR(10),
    religion VARCHAR(30),
    occupation VARCHAR(50),
    education VARCHAR(50),
    income VARCHAR(30),
    father_name VARCHAR(50),
    mother_name VARCHAR(50),
    address TEXT,
    country VARCHAR(50),
    phone VARCHAR(20),
    email VARCHAR(100),
    about_self TEXT,
    hobbies VARCHAR(200),
    looking_for TEXT,
    profile_image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
