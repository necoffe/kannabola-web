import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import TabBar from './components/TabBar'
import LiveTab from './components/LiveTab'
import ScheduleTab from './components/ScheduleTab'
import GroupsTab from './components/GroupsTab'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import type { Match } from './data/channels'

function App() {
  const [activeTab, setActiveTab] = useState(0)
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    loadMatches()
    const interval = setInterval(loadMatches, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  async function loadMatches() {
    try {
      const r = await fetch('/matches.json?t=' + Date.now())
      const d = await r.json()
      setMatches(d.matches || [])
      setLoading(false)
    } catch (e) {
      console.error('Failed to load matches:', e)
      setLoading(false)
    }
  }

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <div className="app-container">
        <main className="main-content">
          <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

          <div className="tab-panels">
            {activeTab === 0 && <LiveTab matches={matches} />}
            {activeTab === 1 && <ScheduleTab matches={matches} loading={loading} />}
            {activeTab === 2 && <GroupsTab matches={matches} />}
          </div>
        </main>
        
        <aside className="sidebar-container">
          <Sidebar matches={matches} />
        </aside>
      </div>

      <Footer />
    </div>
  )
}

export default App
