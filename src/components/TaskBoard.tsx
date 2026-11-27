import { useState, type FormEvent } from 'react'
import type { Task } from '../types'

export function TaskBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [title, setTitle] = useState('')

  const addTask = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    setTasks((prev) => [...prev, { id: Date.now(), title: trimmed, done: false }])
    setTitle('')
  }

  const toggle = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const remove = (id: number) => setTasks((prev) => prev.filter((t) => t.id !== id))

  const done = tasks.filter((t) => t.done).length
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0

  return (
    <section className="card">
      <div className="section-head">
        <h2>Tasks</h2>
        <span className="muted small">
          {done}/{tasks.length} done
        </span>
      </div>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress__bar" style={{ width: `${pct}%` }} />
      </div>

      <form className="inline-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task…"
          aria-label="New task title"
          maxLength={80}
        />
        <button type="submit" className="btn" disabled={!title.trim()}>
          Add
        </button>
      </form>

      <ul className="tasks">
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? 'is-done' : ''}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span>{t.title}</span>
            </label>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => remove(t.id)} aria-label={`Delete ${t.title}`}>
              Delete
            </button>
          </li>
        ))}
        {tasks.length === 0 && <li className="empty">Nothing to do 🎉</li>}
      </ul>
    </section>
  )
}
