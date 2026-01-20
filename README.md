# TaskApp Backend - User API

A Node.js REST API that serves a mock user list stored in a MySQL database, mimicking the structure of [dummyjson.com/users](https://dummyjson.com/users).

## Features

- ✅ **GET /api/users** - Fetch all users from MySQL database
- ✅ Modular architecture (routes, controllers, services, models)
- ✅ Environment-based configuration
- ✅ Parameterized queries to prevent SQL injection
- ✅ Comprehensive error handling
- ✅ Basic logging with Winston
- ✅ Clean project structure
- ✅ Database schema and seed scripts

## Project Structure

```
TaskApp_BackEnd/
├── src/
│   ├── config/
│   │   └── db.js              # Database connection pool
│   ├── controllers/
│   │   └── userController.js  # HTTP request handlers
│   ├── services/
│   │   └── userService.js     # Business logic layer
│   ├── models/
│   │   └── userModel.js      # Data access layer
│   ├── routes/
│   │   └── userRoutes.js     # API route definitions
│   ├── logger/
│   │   └── logger.js         # Winston logger configuration
│   └── app.js                # Express app entry point
├── database/
│   ├── schema.sql            # Database table schema
│   ├── seed.sql              # Seed data for users
│   └── dump.sql              # Complete database dump (schema + data)
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **MySQL** (v5.7 or higher, or MySQL 8.0+)
- **npm** or **yarn**

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd TaskApp_BackEnd
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up MySQL Database

#### Option A: Using Setup Script (Easiest - Recommended)

```bash
# Make sure your .env file is configured first
npm run setup-db
```

This script will automatically:
- Create the database if it doesn't exist
- Create the users table
- Seed the table with sample data

#### Option B: Using MySQL Command Line

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE taskapp_db;

# Exit MySQL
exit

# Import schema
mysql -u root -p taskapp_db < database/schema.sql

# Import seed data
mysql -u root -p taskapp_db < database/seed.sql
```

#### Option C: Using Complete Dump

```bash
# Import complete database (schema + data)
mysql -u root -p taskapp_db < database/dump.sql
```

#### Option D: Using MySQL Workbench or phpMyAdmin

1. Create a new database named `taskapp_db`
2. Import `database/dump.sql` file

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp env.example .env
```

Or create `.env` manually with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=taskapp_db

# Server Configuration
PORT=3000

# Logging
LOG_LEVEL=info
```

**Important:** Replace `your_mysql_password` with your actual MySQL password.

### 5. Run the Server

#### Development Mode (with auto-reload)

```bash
npm run dev
```

#### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

### GET /api/users

Fetch all users from the database.

**Request:**
```bash
GET http://localhost:3000/api/users
```

**Response:**
```json
{
  "users": [
    {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "username": "johndoe",
      "email": "john.doe@example.com",
      "gender": "male",
      "image": "https://i.dummyjson.com/data/users/avatar/1.jpg",
      "birthdate": "1985-06-15",
      "phone": "+1-555-1234",
      "company": "Acme Inc",
      "role": "Developer",
      "country": "USA",
      "city": "New York",
      "street": "123 Main St",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    },
    ...
  ],
  "total": 10
}
```

### GET /

Health check endpoint.

**Response:**
```json
{
  "message": "User API is running",
  "version": "1.0.0",
  "endpoints": {
    "users": "/api/users"
  }
}
```

## Environment Variables

| Variable     | Description                          | Required | Default |
|--------------|--------------------------------------|----------|---------|
| `DB_HOST`    | MySQL host address                   | Yes      | localhost |
| `DB_PORT`    | MySQL port                           | No       | 3306   |
| `DB_USER`    | MySQL username                       | Yes      | -      |
| `DB_PASSWORD`| MySQL password                       | Yes      | -      |
| `DB_NAME`    | MySQL database name                  | Yes      | -      |
| `PORT`       | Express server port                  | No       | 3000   |
| `LOG_LEVEL`  | Logging level (error, warn, info, debug) | No   | info   |

## Database Schema

The `users` table includes the following fields:

- `id` - Primary key (auto-increment)
- `first_name` - User's first name
- `last_name` - User's last name
- `username` - Unique username
- `email` - Unique email address
- `gender` - Enum: 'male', 'female', 'other'
- `image` - Profile image URL
- `birthdate` - Date of birth
- `phone` - Phone number
- `company` - Company name
- `role` - Job role
- `country` - Country
- `city` - City
- `street` - Street address
- `created_at` - Timestamp (auto)
- `updated_at` - Timestamp (auto-update)

## Security Features

- ✅ **SQL Injection Prevention**: All queries use parameterized statements via `mysql2/promise`
- ✅ **Environment Variables**: Sensitive credentials stored in `.env` (not committed to git)
- ✅ **Error Handling**: Comprehensive error handling at all layers
- ✅ **Input Validation**: Database constraints (UNIQUE, NOT NULL, etc.)

## Error Handling

The API handles various error scenarios:

- **503 Service Unavailable**: Database connection failures
- **500 Internal Server Error**: Generic server errors
- **404 Not Found**: Invalid routes
- **Database Errors**: Specific MySQL error codes are caught and handled appropriately

## Logging

The application uses Winston for logging. Logs include:

- Request/response logging
- Database connection status
- Error details
- Server startup information

Logs are output to the console with timestamps and colorized formatting.

## Scripts

- `npm start` - Start server in production mode
- `npm run dev` - Start server with nodemon (auto-reload on file changes)
- `npm run setup-db` - Automatically set up database (create DB, tables, and seed data)

## Troubleshooting

### Database Connection Issues

1. **Check MySQL is running:**
   ```bash
   # Windows
   net start MySQL80
   
   # Linux/Mac
   sudo systemctl status mysql
   ```

2. **Verify database exists:**
   ```sql
   SHOW DATABASES;
   USE taskapp_db;
   SHOW TABLES;
   ```

3. **Check credentials in `.env`:**
   - Ensure `DB_USER` and `DB_PASSWORD` are correct
   - Verify `DB_NAME` matches your database name

### Port Already in Use

If port 3000 is already in use, change the `PORT` in `.env`:

```env
PORT=3001
```

### Module Not Found Errors

Reinstall dependencies:

```bash
rm -rf node_modules package-lock.json
npm install
```

## Development

### Adding New Endpoints

1. Add route in `src/routes/userRoutes.js`
2. Create controller method in `src/controllers/userController.js`
3. Add service method in `src/services/userService.js` (if business logic needed)
4. Add model method in `src/models/userModel.js` (if database access needed)

### Code Structure

- **Routes**: Define API endpoints and map to controllers
- **Controllers**: Handle HTTP requests/responses and error handling
- **Services**: Business logic layer (can be extended for complex operations)
- **Models**: Database access layer with parameterized queries
- **Config**: Database connection and configuration
- **Logger**: Centralized logging configuration

## License

ISC

## Author

TaskApp Backend Team
