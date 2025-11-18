// main.js - handles button clicks and fetches data from API endpoints


const btnFull = document.getElementById('btn-full');
const btnVeg = document.getElementById('btn-veg');
const btnCats = document.getElementById('btn-cats');
const output = document.getElementById('output');


function showError(err) {
output.innerHTML = `<p style="color:crimson">Error: ${err}</p>`;
}


function renderMenu(items) {
if (!items || items.length === 0) {
output.innerHTML = '<p class="hint">No items found.</p>';
return;
}


output.innerHTML = '';
items.forEach(item => {
const div = document.createElement('div');
div.className = 'menu-item';


const vegBadge = item.isVegetarian ? '<span class="badge">Veg</span>' : '';


div.innerHTML = `
<h3>${item.name} <span class="price">₹${item.price}</span> ${vegBadge}</h3>
<div class="category">${item.category}</div>
<p>${item.description}</p>
`;


output.appendChild(div);
});
}


function renderCategories(data) {
if (!data || !data.categories || data.categories.length === 0) {
output.innerHTML = '<p class="hint">No categories found.</p>';
return;
}


output.innerHTML = '';
data.categories.forEach(cat => {
const div = document.createElement('div');
div.className = 'category-count';
div.innerHTML = `<strong>${cat.name}</strong> — ${cat.itemCount} item(s)`;
output.appendChild(div);
});
}


btnFull.addEventListener('click', async () => {
output.innerHTML = '<p class="hint">Loading full menu...</p>';
try {
const res = await fetch('/menu');
if (!res.ok) throw new Error('Failed to fetch /menu');
const data = await res.json();
renderMenu(data);
} catch (e) { showError(e.message); }
});


btnVeg.addEventListener('click', async () => {
output.innerHTML = '<p class="hint">Loading vegetarian options...</p>';
try {
const res = await fetch('/menu/vegetarian');
if (!res.ok) throw new Error('Failed to fetch /menu/vegetarian');
const data = await res.json();
renderMenu(data);
} catch (e) { showError(e.message); }
});


btnCats.addEventListener('click', async () => {
output.innerHTML = '<p class="hint">Loading categories...</p>';
try {
const res = await fetch('/menu/categories');
if (!res.ok) throw new Error('Failed to fetch /menu/categories');
const data = await res.json();
renderCategories(data);
} catch (e) { showError(e.message); }
});


// Optional: load full menu on page load
// window.addEventListener('load', () => btnFull.click());