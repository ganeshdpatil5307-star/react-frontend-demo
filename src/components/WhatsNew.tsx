import { useState } from 'react'

const updates = [
  'Fresh hero heading with a gradient banner',
  'New mint background colour for the light theme',
  'Rounded, gradient buttons with a hover lift',
  'This “What’s New” section with a live feedback counter',
]

export function WhatsNew() {
  const [likes, setLikes] = useState(0)

  return (
    <section className="card whats-new" aria-labelledby="whats-new-title">
      <div className="section-head">
        <h2 id="whats-new-title">✨ What’s New in v1.1</h2>
        <span className="badge">Updated</span>
      </div>
      <ul className="whats-new__list">
        {updates.map((u) => (
          <li key={u}>{u}</li>
        ))}
      </ul>
      <div className="whats-new__actions">
        <button type="button" className="btn" onClick={() => setLikes((n) => n + 1)}>
          👍 Like this update
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setLikes(0)}
          disabled={likes === 0}
        >
          Reset
        </button>
        <span className="whats-new__count" aria-live="polite">
          {likes === 0 ? 'No likes yet — be the first!' : `${likes} ${likes === 1 ? 'like' : 'likes'}`}
        </span>
      </div>
    </section>
  )
}
