// Simple Express server that exposes three GET endpoints and serves static frontend


const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;


// In-memory menu items array (at least 6 items, 3 categories, veg & non-veg)
const menu = [
{
id: 1,
name: 'Margherita Pizza',
category: 'Main Course',
price: 350,
isVegetarian: true,
description: 'Classic pizza with tomato, basil and mozzarella'
},
{
id: 2,
name: 'Butter Chicken',
category: 'Main Course',
price: 420,
isVegetarian: false,
description: 'Creamy tomato-based chicken curry served with naan'
},
{
id: 3,
name: 'Paneer Tikka',
category: 'Appetizer',
price: 240,
isVegetarian: true,
description: 'Chargrilled cottage cheese marinated with spices'
},
{
id: 4,
name: 'Garlic Bread',
category: 'Appetizer',
price: 150,
isVegetarian: true,
description: 'Crispy bread topped with garlic butter and herbs'
},
{
id: 5,
name: 'Gulab Jamun',
category: 'Dessert',
price: 120,
isVegetarian: true,
description: 'Soft milk-based dumplings soaked in sugar syrup'
},
{
id: 6,
name: 'Iced Lemon Tea',
category: 'Beverage',
price: 90,
isVegetarian: true,
description: 'Refreshing lemon tea served chilled'
}
];


// Middleware: serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));


// Endpoint 1: GET /menu -> return all menu items
app.get('/menu', (req, res) => {
res.json(menu);
});


// Endpoint 2: GET /menu/vegetarian -> return only vegetarian items
app.get('/menu/vegetarian', (req, res) => {
const vegItems = menu.filter(item => item.isVegetarian === true);
res.json(vegItems);
});


// Endpoint 3: GET /menu/categories -> return unique categories with counts
app.get('/menu/categories', (req, res) => {
const counts = menu.reduce((acc, item) => {
acc[item.category] = (acc[item.category] || 0) + 1;
return acc;
}, {});


const categories = Object.keys(counts).map(name => ({ name, itemCount: counts[name] }));
res.json({ categories });
});


// Start server
app.listen(PORT, () => {
console.log(`Server started successfully on http://localhost:${PORT}`);
});