# Quick Start Guide

## Setup in 5 Minutes

### 1. Create Database
Execute this SQL in phpMyAdmin or MySQL CLI:

```sql
CREATE DATABASE matrimonial_biodata;
USE matrimonial_biodata;

CREATE TABLE biodata (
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

### 2. Update Database Credentials
Edit `db_config.php`:

```php
define('DB_HOST', 'localhost');    // Change if needed
define('DB_USER', 'root');         // Your MySQL username
define('DB_PASS', '');             // Your MySQL password
```

### 3. Place Files in Web Server
Copy all files to your web server directory (e.g., C:\xampp\htdocs\Biodata-From-main)

### 4. Start Using
- Open: http://localhost/Biodata-From-main/
- Click "Create Biodata" to add records
- View, Edit, or Delete from dashboard

## Component Overview

### Frontend Components (JavaScript)

**create.js** - Features:
- Form validation
- JSON data transmission
- Success/error notifications
- Auto-redirect after creation

**read.js** - Features:
- Load all records or search by ID
- Table display with sorting
- Quick view details
- Links to edit/delete

**update.js** - Features:
- Auto-populate form with existing data
- Partial update support
- Cancel button
- Validation before saving

**delete.js** - Features:
- Confirmation dialog
- Safe deletion
- Page refresh on success

### Backend Components (PHP)

**create.php**
- Validates required fields
- Inserts data into database
- Returns new record ID
- Error handling

**read.php**
- Accepts optional ID parameter
- Returns single or all records
- JSON response format

**update.php**
- Dynamic field updating
- Only updates provided fields
- Validation of record existence

**delete.php**
- Verifies record exists
- Safe deletion
- Confirmation response

## Testing CRUD Operations

### Test CREATE
1. Go to http://localhost/Biodata-From-main/create.html
2. Fill the form
3. Click "Create Biodata"
4. Should show success message

### Test READ
1. Go to http://localhost/Biodata-From-main/
2. See all records in table
3. Enter ID in search box
4. Click "Search" to filter

### Test UPDATE
1. Click "Edit" button on any record
2. Modify fields
3. Click "Update Biodata"
4. Return to dashboard

### Test DELETE
1. Click "Delete" button on any record
2. Confirm deletion
3. Record should be removed

## Common Issues & Solutions

### Error: "Connection failed"
- MySQL server not running
- Wrong credentials in db_config.php
- Database doesn't exist

### Error: "Table not found"
- Run the SQL schema
- Database name mismatch
- Check db_config.php DB_NAME

### Buttons not working
- Check browser console (F12)
- Verify JS files are loading
- Ensure PHP is running on server

### Form not submitting
- Missing field validation
- JavaScript errors
- Network issues

## Performance Tips

1. **Add indexes** to frequently searched columns:
```sql
CREATE INDEX idx_email ON biodata(email);
CREATE INDEX idx_city ON biodata(city);
```

2. **Limit results** for large databases:
```sql
LIMIT 50 OFFSET 0  -- For pagination
```

3. **Archive old records** periodically

4. **Backup database** regularly

## File Permissions

Ensure write access:
```bash
chmod 755 js/ css/
chmod 644 *.php *.html *.css
```

## Next Steps

1. ✅ Deploy application
2. ✅ Test CRUD operations
3. 🔧 Add authentication (see README.md)
4. 🔒 Secure database queries
5. 🎨 Customize styling
6. 📱 Test on mobile
7. 🚀 Deploy to production

## Support Resources

- PHP Documentation: https://www.php.net/
- MySQL Documentation: https://dev.mysql.com/doc/
- JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/

---

Happy coding! 🎉
