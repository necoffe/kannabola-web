import './Sidebar.css'
import { Flame } from 'lucide-react'
import type { Match } from '../data/channels'
import { cleanName, getFlagCode } from '../data/channels'

interface Props {
  matches: Match[]
}

export default function Sidebar({ matches }: Props) {
  // Use the first match as featured, or null if none
  const featured = matches && matches.length > 0 ? matches[0] : null;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Flame size={20} className="featured-icon" strokeWidth={2.5} />
        <h3 className="sidebar-title">Featured Match</h3>
      </div>
      
      {featured ? (
        <div className="featured-card animate-fade-in">
          <div className="fc-stage">{featured.st || 'Group Stage'}</div>
          
          <div className="fc-teams">
            <div className="fc-team">
              <img 
                src={`https://flagcdn.com/w80/${getFlagCode(featured.h)}.png`} 
                alt={featured.h} 
                className="fc-flag"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
              <span className="fc-name">{cleanName(featured.h)}</span>
            </div>
            
            <div className="fc-vs">
              <span className="fc-score">{featured.sc || 'VS'}</span>
            </div>
            
            <div className="fc-team">
              <img 
                src={`https://flagcdn.com/w80/${getFlagCode(featured.a)}.png`} 
                alt={featured.a} 
                className="fc-flag"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
              <span className="fc-name">{cleanName(featured.a)}</span>
            </div>
          </div>
          
          <div className="fc-meta">
            <span>📅 {featured.d}</span>
            <span>⏰ {featured.t} WIB</span>
          </div>
          
          <button className="fc-watch-btn">Tonton Sekarang</button>
        </div>
      ) : (
        <div className="featured-empty">Belum ada jadwal unggulan.</div>
      )}
      
      {/* Additional featured widgets can go here */}
      <div className="promo-card mt-4">
        <h4>Berita Terbaru</h4>
        <p>Ikuti terus update terbaru seputar Piala Dunia 2026 secara eksklusif hanya di Kanna World Cup.</p>
      </div>
    </div>
  )
}
