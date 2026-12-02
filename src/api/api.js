const BASE = import.meta.env.DEV ? '/api' : 'https://dummyjson.com';
const LIMIT = 60;
const FIELDS = 'title,price,category,thumbnail,rating,description,brand,stock';

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Ошибка сети: ' + res.status);
  return res.json();
}

export async function fetchCategories() {
  const data = await get(`${BASE}/products/category-list`);
  return data ?? [];
}

export async function fetchProducts({ search = '', category = 'все', sortBy = 'default' }) {
  const url = search
    ? `${BASE}/products/search?q=${encodeURIComponent(search)}&limit=${LIMIT}&select=${FIELDS}`
    : `${BASE}/products?limit=${LIMIT}&select=${FIELDS}`;
  const data = await get(url);
  let items = data.products ?? [];
  if (category !== 'все') items = items.filter((p) => p.category === category);
  if (sortBy === 'priceAsc') items = [...items].sort((a, b) => a.price - b.price);
  if (sortBy === 'priceDesc') items = [...items].sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') items = [...items].sort((a, b) => b.rating - a.rating);
  return items;
}

export async function fetchProduct(id) {
  return get(`${BASE}/products/${id}`);
}

export function cdnUrl(url) {
  if (!url) return '';
  if (import.meta.env.DEV) return url.replace('https://cdn.dummyjson.com', '/img');
  return url;
}
