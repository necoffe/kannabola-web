import './Footer.css'

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="footer-icon">
            <circle cx="12" cy="12" r="10"/>
            <polygon points="10,8 16,12 10,16 10,8"/>
          </svg>
          <span className="footer-name">Kanna World CUp 2026</span>
          <span className="footer-author">By Nugraha</span>
        </div>
        <p className="footer-text">FIFA World Cup 2026 · Live Streaming</p>
        <p className="footer-copy">© 2026 Kanna World CUp 2026 By Nugraha. All rights reserved.</p>
      </div>
    </footer>
  )
}
