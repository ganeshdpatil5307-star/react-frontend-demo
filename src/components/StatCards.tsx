import type { Stat } from '../types'

export function StatCards({ stats }: { stats: Stat[] }) {
  return (
    <section className="stats" aria-label="Key metrics">
      {stats.map((s) => {
        const up = s.change >= 0
        return (
          <article key={s.label} className="card stat">
            <p className="stat__label">{s.label}</p>
            <p className="stat__value">{s.value}</p>
            <p className={`stat__change ${up ? 'is-up' : 'is-down'}`}>
              {up ? '▲' : '▼'} {Math.abs(s.change).toFixed(1)}% vs last month
            </p>
          </article>
        )
      })}
    </section>
  )
}
