import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET /foods - Paginated list of foods
router.get('/', (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;
    
    // Validate pagination parameters
    if (page < 1 || limit < 1 || limit > 100) {
      return res.status(400).json({
        error: 'Invalid pagination parameters. Page must be >= 1, limit must be between 1 and 100.'
      });
    }
    
    // Get total count for pagination info
    const totalCount = db.prepare('SELECT COUNT(*) as count FROM foods').get();
    
    // Get paginated results
    const foods = db.prepare(`
      SELECT id, code, name, category, unit, calories, protein, carbs, fat
      FROM foods
      ORDER BY name
      LIMIT ? OFFSET ?
    `).all(limit, offset);
    
    const totalPages = Math.ceil(totalCount.count / limit);
    
    res.json({
      foods,
      pagination: {
        page,
        limit,
        total: totalCount.count,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('Error fetching foods:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /foods/search?q=query - Search foods by name or category
router.get('/search', (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.trim().length === 0) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    const searchQuery = `%${q.trim()}%`;
    
    const foods = db.prepare(`
      SELECT id, code, name, category, unit, calories, protein, carbs, fat
      FROM foods
      WHERE name LIKE ? OR category LIKE ?
      ORDER BY 
        CASE 
          WHEN name LIKE ? THEN 1
          WHEN category LIKE ? THEN 2
          ELSE 3
        END,
        name
      LIMIT 50
    `).all(searchQuery, searchQuery, searchQuery, searchQuery);
    
    res.json({
      query: q,
      results: foods,
      count: foods.length
    });
    
  } catch (error) {
    console.error('Error searching foods:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /foods/categories - Get all food categories
router.get('/categories', (req, res) => {
  try {
    const categories = db.prepare(`
      SELECT DISTINCT category, COUNT(*) as count
      FROM foods
      GROUP BY category
      ORDER BY category
    `).all();
    
    res.json(categories);
    
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /foods/:id - Get single food item
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({ error: 'Invalid food ID' });
    }
    
    const food = db.prepare(`
      SELECT id, code, name, category, unit, calories, protein, carbs, fat
      FROM foods
      WHERE id = ?
    `).get(id);
    
    if (!food) {
      return res.status(404).json({ error: 'Food not found' });
    }
    
    res.json(food);
    
  } catch (error) {
    console.error('Error fetching food:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
