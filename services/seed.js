import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import db from '../db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Check if foods table is empty
const isTableEmpty = () => {
  const count = db.prepare('SELECT COUNT(*) as count FROM foods').get();
  return count.count === 0;
};

// Load and seed food data
const seedFoods = async () => {
  try {
    // Check if table is empty
    if (!isTableEmpty()) {
      console.log('Foods table already contains data, skipping seed');
      return;
    }

    console.log('Seeding foods table with data from JSON file...');
    
    // Read JSON file
    const dataPath = join(__dirname, '..', 'data', 'ifct2017_foods.json');
    
    if (!fs.existsSync(dataPath)) {
      console.log('Data file not found, skipping seed');
      return;
    }
    
    const rawData = fs.readFileSync(dataPath, 'utf8');
    const foods = JSON.parse(rawData);
    
    if (!Array.isArray(foods)) {
      console.error('Invalid data format in JSON file');
      return;
    }
    
    console.log(`Found ${foods.length} food items to seed`);
    
    // Begin transaction for better performance
    const insertStmt = db.prepare(`
      INSERT INTO foods (code, name, category, unit, calories, protein, carbs, fat)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    const insertMany = db.transaction((foods) => {
      for (const food of foods) {
        try {
          insertStmt.run(
            food.code,
            food.name,
            food.category,
            food.unit,
            food.calories,
            food.protein,
            food.carbs,
            food.fat
          );
        } catch (error) {
          console.error(`Error inserting food ${food.code}:`, error.message);
        }
      }
    });
    
    insertMany(foods);
    
    // Verify insertion
    const count = db.prepare('SELECT COUNT(*) as count FROM foods').get();
    console.log(`Successfully seeded ${count.count} food items`);
    
  } catch (error) {
    console.error('Error seeding foods:', error);
  }
};

export default seedFoods;
