<?php
// AUTO SETUP SCRIPT - Creates database and tables automatically

$servername = "localhost";
$username = "root";
$password = "";

// Create connection without database
$conn = new mysqli($servername, $username, $password);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

echo "Connected successfully!<br>";

// Create database
$sql = "CREATE DATABASE IF NOT EXISTS matrimonial_biodata";
if ($conn->query($sql) === TRUE) {
    echo "Database created successfully!<br>";
} else {
    echo "Error creating database: " . $conn->error . "<br>";
}

// Select the database
$conn->select_db("matrimonial_biodata");

// Create table
$sql = "CREATE TABLE IF NOT EXISTS biodata (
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
)";

if ($conn->query($sql) === TRUE) {
    echo "Table created successfully!<br>";
    echo "<h3>✅ Setup Complete!</h3>";
    echo "<p>Database and table have been created.</p>";
    echo "<p><a href='index.html'>Go to Application</a></p>";
} else {
    echo "Error creating table: " . $conn->error . "<br>";
}

$conn->close();
?>
