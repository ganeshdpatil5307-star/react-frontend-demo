import { ContactForm } from './components/ContactForm'
import { Header } from './components/Header'
import { ProductTable } from './components/ProductTable'
import { StatCards } from './components/StatCards'
import { TaskBoard } from './components/TaskBoard'
import { WhatsNew } from './components/WhatsNew'
import { config } from './config'
import { initialTasks, products, stats } from './data/sampleData'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <Header theme={theme} onToggleTheme={toggle} />
      <main className="container main">
        <div className="intro hero">
          <h1>🚀 Welcome to the Live Dashboard</h1>
          <p>A lightweight React + TypeScript + Vite demo running on local sample data — now with a fresh look.</p>
        </div>
        <WhatsNew />
        <StatCards stats={stats} />
        <ProductTable products={products} />
        <div className="grid-2">
          <TaskBoard initialTasks={initialTasks} />
          <ContactForm />
        </div>
      </main>
      <footer className="footer container muted small">
        <span>v{config.version}</span>
        <span>API: {config.apiBaseUrl || 'not configured (using sample data)'}</span>
      </footer>
    </>
  )
}
