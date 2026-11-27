import { useMemo, useState } from 'react'
import { categories } from '../data/sampleData'
import type { Category, Product } from '../types'
import { Modal } from './Modal'

type SortKey = 'name' | 'price' | 'stock' | 'rating'
type SortDir = 'asc' | 'desc'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function ProductTable({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'All'>('All')
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [selected, setSelected] = useState<Product | null>(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (q === '' || p.name.toLowerCase().includes(q)),
    )
    const dir = sortDir === 'asc' ? 1 : -1
    return [...filtered].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      return (typeof av === 'string' ? av.localeCompare(bv as string) : av - (bv as number)) * dir
    })
  }, [products, query, category, sortKey, sortDir])

  const changeSort = (key: SortKey) => {
    if (key === sortKey) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const header = (key: SortKey, label: string) => (
    <th scope="col" aria-sort={sortKey === key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button type="button" className="th-btn" onClick={() => changeSort(key)}>
        {label} {sortKey === key ? (sortDir === 'asc' ? '↑' : '↓') : ''}
      </button>
    </th>
  )

  return (
    <section className="card">
      <div className="section-head">
        <h2>Products</h2>
        <div className="toolbar">
          <input
            type="search"
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category | 'All')}
            aria-label="Filter by category"
          >
            <option value="All">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {header('name', 'Name')}
              <th scope="col">Category</th>
              {header('price', 'Price')}
              {header('stock', 'Stock')}
              {header('rating', 'Rating')}
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p.id} onClick={() => setSelected(p)} className="row-click">
                <td>
                  <button type="button" className="link-btn" onClick={() => setSelected(p)}>
                    {p.name}
                  </button>
                </td>
                <td>{p.category}</td>
                <td>{currency.format(p.price)}</td>
                <td>
                  {p.stock === 0 ? <span className="pill pill--danger">Out of stock</span> : p.stock}
                </td>
                <td>★ {p.rating.toFixed(1)}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={5} className="empty">
                  No products match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="muted small">
        Showing {visible.length} of {products.length} products. Click a row for details.
      </p>

      <Modal title={selected?.name ?? ''} open={selected !== null} onClose={() => setSelected(null)}>
        {selected && (
          <dl className="details">
            <dt>Category</dt>
            <dd>{selected.category}</dd>
            <dt>Price</dt>
            <dd>{currency.format(selected.price)}</dd>
            <dt>In stock</dt>
            <dd>{selected.stock}</dd>
            <dt>Rating</dt>
            <dd>★ {selected.rating.toFixed(1)}</dd>
            <dt>Description</dt>
            <dd>{selected.description}</dd>
          </dl>
        )}
      </Modal>
    </section>
  )
}
