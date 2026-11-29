// The store's cart: lines of {slug, key, qty}, kept in this browser only (localStorage; a private window or blocked
// storage simply starts empty and keeps the cart in memory). Nothing is sent anywhere until the buyer sends the order.
import {useSyncExternalStore} from 'react';
import {findGood, variantsOf} from './goods.js';
import {terms} from './shopInfo.js';

const KEY = 'reo-shop-cart-v1';
const listeners = new Set();
const clampQty = n => Math.max(1, Math.min(terms.maxQuantity, Math.round(Number(n) || 1)));
// Keep only lines that still name a piece and a variant on sale (data may change between visits).
const valid = lines => (Array.isArray(lines) ? lines : []).filter(l => {
  const g = findGood(l?.slug);
  return g && variantsOf(g).includes(l.key);
}).map(l => ({slug: l.slug, key: l.key, qty: clampQty(l.qty)}));

function load() {
  try { return valid(JSON.parse(window.localStorage.getItem(KEY) || '[]')); } catch { return []; }
}
let lines = typeof window === 'undefined' ? [] : load();
function save(next) {
  lines = valid(next);
  try { window.localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* storage unavailable: memory only */ }
  listeners.forEach(f => f());
}
if (typeof window !== 'undefined') window.addEventListener('storage', e => { if (e.key === KEY) { lines = load(); listeners.forEach(f => f()); } });

export const cartLines = () => lines;
export function useCart() {
  return useSyncExternalStore(f => { listeners.add(f); return () => listeners.delete(f); }, cartLines, cartLines);
}
export function addToCart(slug, key, qty = 1) {
  const found = lines.find(l => l.slug === slug && l.key === key);
  save(found ? lines.map(l => l === found ? {...l, qty: l.qty + qty} : l) : [...lines, {slug, key, qty}]);
}
export const setQty = (slug, key, qty) => save(lines.map(l => l.slug === slug && l.key === key ? {...l, qty: clampQty(qty)} : l));
export const removeLine = (slug, key) => save(lines.filter(l => !(l.slug === slug && l.key === key)));
export const clearCart = () => save([]);
// Lines with their piece and price, and the order's totals (shipping is free: terms.shippingFee).
export function priced(list = lines) {
  const rows = list.map(l => { const good = findGood(l.slug); return {...l, good, total: good.price * l.qty}; });
  const subtotal = rows.reduce((a, r) => a + r.total, 0);
  return {rows, subtotal, shipping: terms.shippingFee, total: subtotal + terms.shippingFee, count: rows.reduce((a, r) => a + r.qty, 0)};
}
export {clampQty};
