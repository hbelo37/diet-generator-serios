import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Import local modules
import db from './db.js';
import seedFoods from './services/seed.js';
import foodsRouter from './routes/foods.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path} - ${req.ip}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: 'connected',
    uptime: process.uptime()
  });
});

// API routes
app.use('/foods', foodsRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Indian Diet Planner API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      foods: '/foods',
      search: '/foods/search?q=query',
      categories: '/foods/categories'
    },
    documentation: 'Check README.md for setup instructions'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.originalUrl,
    availableEndpoints: [
      'GET /',
      'GET /health',
      'GET /foods',
      'GET /foods/:id',
      'GET /foods/search?q=query',
      'GET /foods/categories'
    ]
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nReceived SIGINT. Closing database connection...');
  db.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nReceived SIGTERM. Closing database connection...');
  db.close();
  process.exit(0);
});

// Start server
const startServer = async () => {
  try {
    // Seed database with food data
    await seedFoods();
    
    // Start listening
    app.listen(PORT, () => {
      console.log(`🚀 Indian Diet Planner API server running on port ${PORT}`);
      console.log(`📊 Database: ${process.env.DB_PATH || 'foods.db'}`);
      console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/health`);
      console.log(`📚 API docs: http://localhost:${PORT}/`);
    });
    
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
