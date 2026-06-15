import { useState, useMemo } from 'react'
import { GROUPS, cleanName, getFlagCode } from '../data/channels'
import type { Match } from '../data/channels'
import './ScheduleTab.css'

interface Props {
  matches: Match[]
  loading: boolean
}

const STAGE_MAP: Record<string, string> = {
  group: 'Grup',
  r16: 'Babak 16',
  qf: 'Perempat Final',
  sf: 'Semi Final',
  '3rd': 'Perebutan Juara 3',
  f: 'Final',
}

const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des']

export default function ScheduleTab({ matches, loading }: Props) {
  const [groupFilter, setGroupFilter] = useState('')
  const [stageFilter, setStageFilter] = useState('')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return matches
      .filter((m) => {
        if (groupFilter && m.g !== groupFilter) return false
        if (stageFilter && m.st !== stageFilter) return false
        if (q) {
          const hn = cleanName(m.h).toLowerCase()
          const an = cleanName(m.a).toLowerCase()
          if (!hn.includes(q) && !an.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t))
  }, [matches, groupFilter, stageFilter, search])

  // Group by date
  const byDate = useMemo(() => {
    const map: Record<string, Match[]> = {}
    filtered.forEach((m) => {
      if (!map[m.d]) map[m.d] = []
      map[m.d].push(m)
    })
    return map
  }, [filtered])

  if (loading) {
    return <div className="schedule-loading">Loading jadwal pertandingan...</div>
  }

  return (
    <div className="schedule-tab animate-fade-in">
      <div className="filter-bar">
        <select value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)}>
          <option value="">Semua Grup</option>
          {Object.keys(GROUPS)
            .sort()
            .map((g) => (
              <option key={g} value={g}>
                Grup {g}
              </option>
            ))}
        </select>
        <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <option value="">Semua Fase</option>
          {Object.entries(STAGE_MAP).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="🔍 Cari tim..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="no-matches">Tidak ada pertandingan</div>
      ) : (
        Object.entries(byDate).map(([date, ms]) => {
          const d = new Date(date + 'T00:00:00')
          const dateStr = `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`

          return (
            <div key={date} className="date-section">
              <div className="date-header">{dateStr}</div>
              {ms.map((m, i) => {
                const hn = cleanName(m.h)
                const an = cleanName(m.a)
                const hf = getFlagCode(m.h)
                const af = getFlagCode(m.a)
                const stLabel = m.st ? STAGE_MAP[m.st] || m.st : ''

                return (
                  <div key={i} className="match-card">
                    <div className="match-header">
                      <div className="match-team">
                        {hf !== 'xx' && (
                          <img src={`https://flagcdn.com/w40/${hf}.png`} alt={hf} />
                        )}
                        {hn}
                      </div>
                      <div className="match-score">{m.sc || 'vs'}</div>
                      <div className="match-team">
                        {af !== 'xx' && (
                          <img src={`https://flagcdn.com/w40/${af}.png`} alt={af} />
                        )}
                        {an}
                      </div>
                    </div>
                    <div className="match-meta">
                      {m.g && <span>Grup {m.g}</span>}
                      {stLabel && <span className="stage">{stLabel}</span>}
                      <span>• {m.t} WIB</span>
                      {m.v && <span className="venue">📍 {m.v}</span>}
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })
      )}
    </div>
  )
}
