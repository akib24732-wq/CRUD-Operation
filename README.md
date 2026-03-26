# Matrimonial Biodata Management System

A complete CRUD (Create, Read, Update, Delete) application for managing matrimonial biodata using PHP, MySQL, and JavaScript.

## Project Structure

```
Biodata-From-main/
├── index.html              # Dashboard - View all biodata
├── create.html             # Create new biodata form
├── update.html             # Update existing biodata form
├── styles.css              # Global styles
├── css/
│   └── main.css            # Application-specific styles
├── js/
│   ├── create.js           # Handle CREATE operations
│   ├── read.js             # Handle READ operations
│   ├── update.js           # Handle UPDATE operations
│   └── delete.js           # Handle DELETE operations
├── db_config.php           # Database configuration
├── create.php              # Create API endpoint
├── read.php                # Read API endpoint
├── update.php              # Update API endpoint
├── delete.php              # Delete API endpoint
└── database_schema.sql     # Database schema
```

## Features

- ✅ **Create**: Add new matrimonial biodata with comprehensive information
- ✅ **Read**: View all biodata records or search by ID
- ✅ **Update**: Modify existing biodata records
- ✅ **Delete**: Remove biodata records with confirmation
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile
- ✅ **Form Validation**: Client and server-side validation
- ✅ **Modern UI**: Beautiful gradient design with smooth transitions

## Prerequisites

- PHP 7.0 or higher
- MySQL 5.7 or higher
- A web server (Apache, Nginx, etc.)
- Modern web browser

## Setup Instructions

### Step 1: Create Database

1. Open phpMyAdmin or MySQL command line
2. Execute the SQL in `database_schema.sql`:

```sql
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
    caste VARCHAR(30),
    occupation VARCHAR(50),
    education VARCHAR(50),
    income VARCHAR(30),
    father_name VARCHAR(50),
    mother_name VARCHAR(50),
    address TEXT,
    city VARCHAR(50),
    state VARCHAR(50),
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
```

### Step 2: Configure Database Connection

Edit `db_config.php`:

```php
define('DB_HOST', 'localhost');    // Your MySQL host
define('DB_USER', 'root');         // Your MySQL username
define('DB_PASS', '');             // Your MySQL password
define('DB_NAME', 'matrimonial_biodata');
```

### Step 3: Deploy Files

1. Copy all files to your web server directory (e.g., `htdocs` for Apache)
2. Ensure the `js/` and `css/` directories are created

### Step 4: Access the Application

- Open your browser
- Navigate to: `http://localhost/Biodata-From-main/` (adjust path as needed)

## Usage Guide

### Creating a Biodata

1. Click "Create Biodata" in the navigation
2. Fill in the form fields
3. Click "Create Biodata" button
4. System will redirect to dashboard on success

### Viewing Biodata

1. Dashboard shows all biodata in a table format
2. Use "Search" to find a specific biodata by ID
3. Click "View" button to see full details

### Updating Biodata

1. Click "Edit" button in the table
2. Modify the required fields
3. Click "Update Biodata" button

### Deleting Biodata

1. Click "Delete" button in the table
2. Confirm the deletion when prompted
3. Record will be removed from the database

## File Descriptions

### PHP Backend Files

- **db_config.php**: Database connection configuration
- **create.php**: Handles biodata insertion (POST request)
- **read.php**: Retrieves biodata (GET request with optional ID)
- **update.php**: Updates biodata (POST request)
- **delete.php**: Removes biodata (POST request)

### JavaScript Component Files

- **create.js**: Form submission and validation for new biodata
- **read.js**: Load and display biodata records
- **update.js**: Load existing data and handle updates
- **delete.js**: Safe deletion with confirmation

### HTML Files

- **index.html**: Main dashboard
- **create.html**: Create form
- **update.html**: Update form

## Database Field Descriptions

| Field | Type | Purpose |
|-------|------|---------|
| id | INT | Auto-increment unique identifier |
| first_name | VARCHAR(50) | User's first name (required) |
| last_name | VARCHAR(50) | User's last name (required) |
| gender | VARCHAR(10) | Gender (Male/Female) (required) |
| date_of_birth | DATE | Date of birth (required) |
| email | VARCHAR(100) | Email address (required) |
| height | VARCHAR(10) | Height information |
| religion | VARCHAR(30) | Religious background |
| caste | VARCHAR(30) | Caste information |
| occupation | VARCHAR(50) | Job/profession |
| education | VARCHAR(50) | Educational qualification |
| income | VARCHAR(30) | Annual income range |
| father_name | VARCHAR(50) | Father's name |
| mother_name | VARCHAR(50) | Mother's name |
| address | TEXT | Residential address |
| city | VARCHAR(50) | City name |
| state | VARCHAR(50) | State name |
| country | VARCHAR(50) | Country name |
| phone | VARCHAR(20) | Contact phone number |
| about_self | TEXT | Personal description |
| hobbies | VARCHAR(200) | Hobbies and interests |
| looking_for | TEXT | Partner preferences |
| created_at | TIMESTAMP | Record creation time |
| updated_at | TIMESTAMP | Record last update time |

## API Endpoints

### Create Biodata
- **URL**: `create.php`
- **Method**: POST
- **Content-Type**: application/json
- **Example Request**:
```json
{
  "first_name": "Raj",
  "last_name": "Kumar",
  "gender": "Male",
  "date_of_birth": "1995-05-15",
  "email": "raj@example.com",
  ...
}
```

### Read Biodata
- **URL**: `read.php`
- **Method**: GET
- **Parameters**:
  - `id` (optional): Specific biodata ID
- **Example URLs**:
  - All records: `read.php`
  - Specific record: `read.php?id=1`

### Update Biodata
- **URL**: `update.php`
- **Method**: POST
- **Content-Type**: application/json
- **Example Request**:
```json
{
  "id": 1,
  "occupation": "Software Engineer",
  "city": "Bangalore"
}
```

### Delete Biodata
- **URL**: `delete.php`
- **Method**: POST
- **Content-Type**: application/json
- **Example Request**:
```json
{
  "id": 1
}
```

## Security Notes

⚠️ **Important**: This is a basic implementation. For production use:

1. Implement user authentication
2. Use prepared statements for SQL queries (recommended)
3. Add CSRF token validation
4. Implement file upload validation
5. Add rate limiting
6. Use HTTPS
7. Add input sanitization
8. Implement logging
9. Add user roles and permissions

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check `db_config.php` credentials
- Ensure database name is correct

### CRUD Operations Fail
- Check browser console for JavaScript errors
- Verify PHP is enabled on server
- Check file permissions

### Styling Issues
- Ensure `css/main.css` and `styles.css` are loaded
- Check file paths in HTML files

## Future Enhancements

- [ ] User authentication and login system
- [ ] File upload for profile images
- [ ] Advanced search filters
- [ ] Export to PDF/CSV
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] User-to-user messaging
- [ ] Profile matching algorithm
- [ ] Profile views tracking
- [ ] Premium features

## License

This project is open source and available for educational and commercial use.

## Support

For issues or questions, please refer to the code comments or create an issue in your repository.

---

**Created**: 2024
**Last Updated**: March 26, 2024
