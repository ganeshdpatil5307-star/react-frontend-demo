import type { Category, Product, Stat, Task } from '../types'

export const categories: Category[] = ['Electronics', 'Home', 'Outdoors', 'Books']

export const products: Product[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 129.99, stock: 34, rating: 4.6, description: 'Over-ear headphones with active noise cancellation and 30-hour battery life.' },
  { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 89.5, stock: 12, rating: 4.4, description: 'Compact 75% layout with hot-swappable switches and RGB backlight.' },
  { id: 3, name: 'Ceramic Pour-Over Set', category: 'Home', price: 42, stock: 58, rating: 4.8, description: 'Hand-glazed dripper, carafe and two cups for slow morning coffee.' },
  { id: 4, name: 'Linen Throw Blanket', category: 'Home', price: 64, stock: 0, rating: 4.2, description: 'Stone-washed linen, breathable in summer and cosy in winter.' },
  { id: 5, name: 'Trail Running Shoes', category: 'Outdoors', price: 119, stock: 21, rating: 4.5, description: 'Grippy outsole and rock plate for technical mountain trails.' },
  { id: 6, name: 'Ultralight Tent', category: 'Outdoors', price: 349, stock: 5, rating: 4.7, description: 'Two-person, three-season tent weighing just 1.1 kg.' },
  { id: 7, name: 'Insulated Water Bottle', category: 'Outdoors', price: 29.95, stock: 140, rating: 4.3, description: 'Keeps drinks cold for 24 hours or hot for 12.' },
  { id: 8, name: 'Designing Data Systems', category: 'Books', price: 38.5, stock: 17, rating: 4.9, description: 'A practical guide to building reliable, scalable software.' },
  { id: 9, name: 'The Small Garden', category: 'Books', price: 24, stock: 9, rating: 4.1, description: 'Ideas for balconies, patios and tiny backyards.' },
  { id: 10, name: '4K USB-C Monitor', category: 'Electronics', price: 399, stock: 7, rating: 4.5, description: '27-inch IPS panel with 90 W USB-C power delivery.' },
]

export const stats: Stat[] = [
  { label: 'Revenue', value: '$48.2k', change: 12.4 },
  { label: 'Orders', value: '1,284', change: 6.1 },
  { label: 'Customers', value: '932', change: -2.3 },
  { label: 'Avg. order', value: '$37.55', change: 3.8 },
]

export const initialTasks: Task[] = [
  { id: 1, title: 'Review pull requests', done: true },
  { id: 2, title: 'Update deployment docs', done: false },
  { id: 3, title: 'Plan next sprint', done: false },
]
