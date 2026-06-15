import { useState, useEffect } from 'react'
import './StatusBar.css'

export default function StatusBar() {
  const [time, setTime] = useState('')

  useEffect(() => {
    function update() {
      const now = new Date()
      const wib = new Date(now.getTime() + (7 * 60 - now.getTimezoneOffset()) * 60 * 1000)
      setTime(wib.toISOString().slice(11, 19) + ' WIB')
    }
    update()
    const iv = setInterval(update, 1000)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="status-bar">
      <span className="status-title">⚽ FIFA World Cup 2026</span>
      <span className="status-right">
        <span className="live-badge">● LIVE</span>
        <span className="clock">{time}</span>
      </span>
    </div>
  )
}
