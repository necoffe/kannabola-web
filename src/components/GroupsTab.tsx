import { useMemo } from 'react'
import { GROUPS, normName, isPlaceholder } from '../data/channels'
import type { Match } from '../data/channels'
import './GroupsTab.css'

interface Props {
  matches: Match[]
}

interface Standing {
  name: string
  flag: string
  gp: number
  w: number
  d: number
  l: number
  gf: number
  ga: number
  pts: number
  group: string
}

export default function GroupsTab({ matches }: Props) {
  const groups = useMemo(() => {
    // Init all teams
    const teams: Record<string, Standing> = {}
    for (const [g, list] of Object.entries(GROUPS)) {
      for (const t of list) {
        teams[t.name] = {
          name: t.name,
          flag: t.flag,
          gp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0,
          group: g,
        }
      }
    }

    // Compute from finished matches
    for (const m of matches) {
      if (!m.st) continue
      const status = m.st.toLowerCase()
      if (status !== 'ft' && status !== 'final') continue

      const hn = normName(m.h)
      const an = normName(m.a)
      if (isPlaceholder(m.h) || isPlaceholder(m.a)) continue

      const parts = (m.sc || '').split('-')
      if (parts.length < 2) continue
      const hs = parseInt(parts[0]), as_ = parseInt(parts[1])
      if (isNaN(hs) || isNaN(as_)) continue

      const hTeam = Object.values(teams).find(
        (t) => t.name === hn || t.name.includes(hn) || hn.includes(t.name)
      )
      const aTeam = Object.values(teams).find(
        (t) => t.name === an || t.name.includes(an) || an.includes(t.name)
      )
      if (!hTeam || !aTeam) continue

      hTeam.gp++; aTeam.gp++
      hTeam.gf += hs; hTeam.ga += as_
      aTeam.gf += as_; aTeam.ga += hs
      if (hs > as_) { hTeam.w++; hTeam.pts += 3; aTeam.l++ }
      else if (hs < as_) { aTeam.w++; aTeam.pts += 3; hTeam.l++ }
      else { hTeam.d++; aTeam.d++; hTeam.pts++; aTeam.pts++ }
    }

    // Organize by group
    const result: Record<string, Standing[]> = {}
    for (const g of Object.keys(GROUPS)) result[g] = []
    for (const t of Object.values(teams)) {
      if (result[t.group]) result[t.group].push(t)
    }
    // Sort each group
    for (const g of Object.keys(result)) {
      result[g].sort(
        (a, b) =>
          b.pts - a.pts ||
          (b.gf - b.ga) - (a.gf - a.ga) ||
          b.gf - a.gf
      )
    }
    return result
  }, [matches])

  return (
    <div className="groups-tab animate-fade-in">
      <div className="group-grid">
        {Object.entries(groups).map(([g, list]) => (
          <div key={g} className="group-card">
            <h3>Grup {g}</h3>
            <table className="standings-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Negara</th>
                  <th>P</th>
                  <th>M</th>
                  <th>S</th>
                  <th>K</th>
                  <th>GM</th>
                  <th>GK</th>
                  <th>SG</th>
                  <th>Poin</th>
                </tr>
              </thead>
              <tbody>
                {list.map((t, i) => {
                  const sg = t.gf - t.ga
                  return (
                    <tr key={t.name}>
                      <td>{i + 1}</td>
                      <td>
                        <div className="team-cell">
                          <img
                            src={`https://flagcdn.com/w20/${t.flag}.png`}
                            alt={t.flag}
                          />
                          {t.name}
                        </div>
                      </td>
                      <td>{t.gp}</td>
                      <td>{t.w}</td>
                      <td>{t.d}</td>
                      <td>{t.l}</td>
                      <td>{t.gf}</td>
                      <td>{t.ga}</td>
                      <td>{sg > 0 ? '+' : ''}{sg}</td>
                      <td className="pts">{t.pts}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  )
}
