# Indian Diet Planner Backend API

A Node.js + Express backend API for an Indian Diet Planner application with SQLite database integration.

## 🚀 Features

- **Food Database**: Comprehensive Indian food database with nutritional information
- **RESTful API**: Clean, documented API endpoints for food data
- **Search & Pagination**: Advanced search with pagination support
- **SQLite Database**: Lightweight, file-based database using `better-sqlite3`
- **Auto-seeding**: Automatic data ingestion from JSON file on first run
- **Error Handling**: Comprehensive error handling and logging
- **CORS Support**: Cross-origin resource sharing enabled

## 📊 Database Schema

The `foods` table contains the following fields:

| Field | Type | Description |
|-------|------|-------------|
| `id` | INTEGER | Primary key, auto-increment |
| `code` | TEXT | Unique food code (e.g., "A01") |
| `name` | TEXT | Food name (e.g., "Rice raw polished") |
| `category` | TEXT | Food category (e.g., "cereal", "pulse") |
| `unit` | TEXT | Measurement unit (e.g., "100g") |
| `calories` | REAL | Calories per unit |
| `protein` | REAL | Protein content (g) per unit |
| `carbs` | REAL | Carbohydrate content (g) per unit |
| `fat` | REAL | Fat content (g) per unit |
| `created_at` | DATETIME | Record creation timestamp |
| `updated_at` | DATETIME | Record update timestamp |

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn package manager

### 1. Clone/Download Project

```bash
# Navigate to your project directory
cd "path/to/your/project"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` file with your preferred settings:

```env
# Database Configuration
DB_PATH=foods.db

# Server Configuration
PORT=3000
NODE_ENV=development

# Logging
LOG_LEVEL=info
```

### 4. Data Preparation

Ensure your `data/ifct2017_foods.json` file is in place. The file should contain an array of food objects with the structure shown in the database schema.

### 5. Start the Server

```bash
# Production
npm start

# Development (with auto-restart)
npm run dev
```

The server will automatically:
- Create the SQLite database
- Create the `foods` table
- Seed the database with food data from the JSON file
- Start listening on the specified port

## 🌐 API Endpoints

### Base URL
```
http://localhost:3000
```

### Health Check
```
GET /health
```
Returns server status and uptime information.

### Food Endpoints

#### 1. Get All Foods (Paginated)
```
GET /foods?page=1&limit=20
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)

**Response:**
```json
{
  "foods": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

#### 2. Get Food by ID
```
GET /foods/:id
```

**Response:**
```json
{
  "id": 1,
  "code": "A01",
  "name": "Rice raw polished",
  "category": "cereal",
  "unit": "100g",
  "calories": 345,
  "protein": 6.8,
  "carbs": 78.2,
  "fat": 0.5
}
```

#### 3. Search Foods
```
GET /foods/search?q=rice
```

**Query Parameters:**
- `q` (required): Search query for food name or category

**Response:**
```json
{
  "query": "rice",
  "results": [...],
  "count": 5
}
```

#### 4. Get Food Categories
```
GET /foods/categories
```

**Response:**
```json
[
  {
    "category": "cereal",
    "count": 5
  },
  {
    "category": "pulse",
    "count": 4
  }
]
```

## 📁 Project Structure

```
indian-diet-planner-backend/
├── data/
│   └── ifct2017_foods.json     # Food dataset
├── routes/
│   └── foods.js                # Food API routes
├── services/
│   └── seed.js                 # Database seeding service
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
├── db.js                       # Database connection & setup
├── index.js                    # Main Express server
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_PATH` | `foods.db` | SQLite database file path |
| `PORT` | `3000` | Server port number |
| `NODE_ENV` | `development` | Node environment |
| `LOG_LEVEL` | `info` | Logging level |

### Database Configuration

The SQLite database is automatically created in the project root directory. You can change the location by setting the `DB_PATH` environment variable.

## 🚦 Development

### Running in Development Mode

```bash
npm run dev
```

This uses Node.js built-in watch mode for automatic restarts during development.

### Logging

The application includes comprehensive logging:
- Request logging with timestamps
- Database operation logging
- Error logging with stack traces
- Seeding progress logging

### Error Handling

- Input validation for all endpoints
- Proper HTTP status codes
- Detailed error messages in development
- Graceful error handling for database operations

## 🧪 Testing the API

### Using curl

```bash
# Health check
curl http://localhost:3000/health

# Get all foods (first page)
curl http://localhost:3000/foods

# Search for rice
curl "http://localhost:3000/foods/search?q=rice"

# Get food by ID
curl http://localhost:3000/foods/1

# Get categories
curl http://localhost:3000/foods/categories
```

### Using Postman/Insomnia

Import the following collection:

```json
{
  "info": {
    "name": "Indian Diet Planner API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/health"
      }
    },
    {
      "name": "Get Foods",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/foods?page=1&limit=10"
      }
    },
    {
      "name": "Search Foods",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/foods/search?q=rice"
      }
    }
  ]
}
```

## 🚨 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Change port in .env file
   PORT=3001
   ```

2. **Database permission errors**
   ```bash
   # Ensure write permissions in project directory
   chmod 755 .
   ```

3. **Module not found errors**
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Data not seeding**
   - Check if `data/ifct2017_foods.json` exists
   - Verify JSON file format is correct
   - Check console logs for seeding errors

### Logs

Check the console output for:
- Database connection status
- Table creation confirmation
- Seeding progress and completion
- Request/response logging
- Error details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the console logs
3. Verify your environment configuration
4. Check the API documentation above

---

**Happy Diet Planning! 🥗🍎**
