import { useState, useRef, useEffect, useCallback } from 'react'
import Hls from 'hls.js'
import { CHANNELS, getStreamUrl, cleanName, getFlagCode } from '../data/channels'
import type { Match } from '../data/channels'
import './LiveTab.css'

interface Props {
  matches: Match[]
}

export default function LiveTab({ matches }: Props) {
  const [currentCh, setCurrentCh] = useState(0)
  const [status, setStatus] = useState('Loading...')
  const [statusType, setStatusType] = useState<'loading' | 'error' | 'ready'>('loading')
  const [showOverlay, setShowOverlay] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsRef = useRef<Hls | null>(null)

  const playChannel = useCallback((idx: number) => {
    setCurrentCh(idx)
    const ch = CHANNELS[idx]
    const url = getStreamUrl(ch)
    const video = videoRef.current
    if (!video) return

    if (hlsRef.current) {
      hlsRef.current.destroy()
      hlsRef.current = null
    }

    setShowOverlay(true)
    setStatusType('loading')
    setStatus(`Memuat ${ch.name}...`)

    if (Hls.isSupported()) {
      const hls = new Hls({
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        enableWorker: true,
        lowLatencyMode: false,
        startFragPrefetch: true,
        manifestLoadPolicy: {
          default: {
            maxLoadTimeMs: 15000,
            timeoutRetry: { maxNumRetry: 3, retryDelayMs: 2000, maxRetryDelayMs: 8000 },
          },
        } as any,
        fragLoadPolicy: {
          default: {
            maxLoadTimeMs: 15000,
            timeoutRetry: { maxNumRetry: 3, retryDelayMs: 2000, maxRetryDelayMs: 8000 },
          },
        } as any,
      })

      hls.loadSource(url)
      hls.attachMedia(video)

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setShowOverlay(false)
        setStatusType('ready')
        video.play().catch((e) => console.warn('Play blocked:', e))
      })

      hls.on(Hls.Events.ERROR, (_event, data) => {
        console.error('HLS error:', data.type, data.details)
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            setStatusType('error')
            setStatus(`Gagal memuat ${ch.name}. Mencoba ulang...`)
            hls.startLoad()
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            setStatusType('error')
            setStatus('Error media. Memulihkan...')
            hls.recoverMediaError()
          } else {
            setStatusType('error')
            setStatus(`Gagal memuat ${ch.name}. Pilih channel lain.`)
            hls.destroy()
            hlsRef.current = null
          }
        }
      })

      hlsRef.current = hls
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url
      video.addEventListener('loadedmetadata', () => {
        setShowOverlay(false)
        video.play().catch((e) => console.warn('Play blocked:', e))
      })
    } else {
      setStatusType('error')
      setStatus('Browser ini tidak mendukung HLS')
    }
  }, [])

  useEffect(() => {
    playChannel(0)
    return () => {
      if (hlsRef.current) hlsRef.current.destroy()
    }
  }, [playChannel])



  const safeMatches = Array.isArray(matches) ? matches : []

  const liveMatches = safeMatches.filter(
    (m) => m && (m.st === 'live' || m.st === '1H' || m.st === '2H' || m.st === 'HT' || m.st === 'ET' || m.st === 'PEN')
  )

  const upcomingMatches = safeMatches
    .filter((m) => m && (!m.st || m.st === ''))
    .sort((a, b) => ((a?.d || '') + (a?.t || '')).localeCompare((b?.d || '') + (b?.t || '')))
    .slice(0, 3)

  try {
    return (
      <div className="live-tab animate-fade-in">
        {/* Video Player */}
        <div className="video-card">
          <div className="video-wrap">
            <video ref={videoRef} id="player" controls autoPlay muted playsInline />

            {showOverlay && (
              <div className="player-overlay">
                <div className={`overlay-content ${statusType}`}>
                  {statusType === 'loading' && (
                    <div className="spinner" />
                  )}
                  {statusType === 'error' && (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  )}
                  <span>{status}</span>
                </div>
              </div>
            )}
          </div>

          {/* Channel Selector */}
          <div className="ch-strip">
            <span className="ch-label">Channel</span>
            <div className="ch-row">
              {(CHANNELS || []).map((ch, i) => (
                <button
                  key={ch?.code || i}
                  className={`ch-item ${i === currentCh ? 'active' : ''}`}
                  onClick={() => playChannel(i)}
                  title={ch?.name || 'Channel'}
                >
                  <div className="ch-flag">
                    {ch?.flag && (
                      <img
                        src={`https://flagcdn.com/w40/${ch.flag}.png`}
                        alt={ch.flag}
                        loading="lazy"
                      />
                    )}
                  </div>
                  <span className="ch-name">{ch?.name || `CH ${i+1}`}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Matches Bar */}
        {upcomingMatches.length > 0 && (
          <div className="live-bar-card">
            <div className="live-bar-header">
              <span style={{ fontSize: '1.1rem' }}>📅</span>
              <h3>Pertandingan Mendatang</h3>
            </div>
            <div className="live-matches-grid">
              {upcomingMatches.map((m, i) => {
                if (!m) return null
                const hn = cleanName(m.h || '')
                const an = cleanName(m.a || '')
                const hf = getFlagCode(m.h || '')
                const af = getFlagCode(m.a || '')
                
                const d = new Date((m.d || '') + 'T00:00:00')
                const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
                const dayStr = !isNaN(d.getTime()) ? days[d.getDay()] : ''
                const dateNum = !isNaN(d.getTime()) ? d.getDate() : ''

                return (
                  <div key={i} className="live-match-card">
                    <div className="lm-team">
                      {hf !== 'xx' && <img src={`https://flagcdn.com/w20/${hf}.png`} alt={hf} />}
                      <span>{hn || 'TBA'}</span>
                    </div>
                    <div className="lm-center">
                      <span className="lm-score" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {dayStr ? `${dayStr}, ${dateNum}` : '-'}
                      </span>
                      <span className="lm-status" style={{ background: 'var(--bg-surface-3)', color: 'var(--text-primary)' }}>
                        {m.t ? `${m.t} WIB` : 'TBA'}
                      </span>
                    </div>
                    <div className="lm-team right">
                      {af !== 'xx' && <img src={`https://flagcdn.com/w20/${af}.png`} alt={af} />}
                      <span>{an || 'TBA'}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Live Matches Bar */}
        <div className="live-bar-card">
          <div className="live-bar-header">
            <span className="live-dot-animated"></span>
            <h3>Live Sekarang</h3>
            <span className="live-count">
              {liveMatches.length > 0 ? `${liveMatches.length} pertandingan` : ''}
            </span>
          </div>

          {liveMatches.length === 0 ? (
            <div className="no-live">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
              <p>Tidak ada pertandingan live saat ini</p>
            </div>
          ) : (
            <div className="live-matches-grid">
              {liveMatches.map((m, i) => {
                if (!m) return null
                const hn = cleanName(m.h || '')
                const an = cleanName(m.a || '')
                const hf = getFlagCode(m.h || '')
                const af = getFlagCode(m.a || '')
                return (
                  <div key={i} className="live-match-card">
                    <div className="lm-team">
                      {hf !== 'xx' && <img src={`https://flagcdn.com/w20/${hf}.png`} alt={hf} />}
                      <span>{hn || 'TBA'}</span>
                    </div>
                    <div className="lm-center">
                      <span className="lm-score">{m.sc || '-'}</span>
                      <span className="lm-status">{m.st || ''}</span>
                    </div>
                    <div className="lm-team right">
                      {af !== 'xx' && <img src={`https://flagcdn.com/w20/${af}.png`} alt={af} />}
                      <span>{an || 'TBA'}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    )
  } catch (err: any) {
    return (
      <div style={{ padding: 40, color: 'red', background: '#fff' }}>
        <h2>LiveTab Crash!</h2>
        <pre>{err.stack || err.message || String(err)}</pre>
      </div>
    )
  }
}
