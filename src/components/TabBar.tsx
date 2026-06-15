import './TabBar.css'
import { MonitorPlay, CalendarDays, Trophy } from 'lucide-react'

interface Props {
  activeTab: number
  onTabChange: (idx: number) => void
}

const TABS = [
  { label: 'Live', icon: MonitorPlay },
  { label: 'Jadwal', icon: CalendarDays },
  { label: 'Grup', icon: Trophy },
]

export default function TabBar({ activeTab, onTabChange }: Props) {
  return (
    <div className="tab-bar">
      {TABS.map((tab, i) => {
        const Icon = tab.icon
        return (
          <button
            key={i}
            className={`tab-btn ${i === activeTab ? 'active' : ''}`}
            onClick={() => onTabChange(i)}
          >
            <span className="tab-icon"><Icon size={18} strokeWidth={2.2} /></span>
            <span className="tab-label">{tab.label}</span>
            {i === activeTab && <span className="tab-indicator" />}
          </button>
        )
      })}
    </div>
  )
}

