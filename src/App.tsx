import { ContactForm } from './components/ContactForm'
import { Header } from './components/Header'
import { ProductTable } from './components/ProductTable'
import { StatCards } from './components/StatCards'
import { TaskBoard } from './components/TaskBoard'
import { config } from './config'
import { initialTasks, products, stats } from './data/sampleData'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <Header theme={theme} onToggleTheme={toggle} />
      <main className="container main">
        <div className="intro">
          <h1>Dashboard</h1>
          <p className="muted">A lightweight React + TypeScript + Vite demo running on local sample data.</p>
        </div>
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
