import React from 'react';
import './RelatedStreams.css';
import { PlayCircle } from 'lucide-react';

const streams = [
  {
    id: 1,
    title: 'France vs Germany',
    league: 'Friendly Match',
    viewers: '124K',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbecbfd39?w=300&h=169&fit=crop',
    isLive: true
  },
  {
    id: 2,
    title: 'Spain vs Italy',
    league: 'UEFA Nations League',
    viewers: '89K',
    thumbnail: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=300&h=169&fit=crop',
    isLive: true
  },
  {
    id: 3,
    title: 'England vs Portugal',
    league: 'Euro Qualifiers',
    viewers: '210K',
    thumbnail: 'https://images.unsplash.com/photo-1508344928928-7137b29de216?w=300&h=169&fit=crop',
    isLive: false
  }
];

const RelatedStreams: React.FC = () => {
  return (
    <div className="related-streams glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h3 className="section-title">More Matches</h3>
      
      <div className="streams-list">
        {streams.map((stream) => (
          <div key={stream.id} className="stream-card hover-glow">
            <div className="stream-thumbnail">
              <img src={stream.thumbnail} alt={stream.title} />
              {stream.isLive && (
                <div className="live-tag">
                  <span className="dot animate-pulse"></span> LIVE
                </div>
              )}
              <div className="play-overlay">
                <PlayCircle size={40} className="text-lime" />
              </div>
            </div>
            <div className="stream-info">
              <h4 className="stream-title">{stream.title}</h4>
              <p className="stream-league">{stream.league}</p>
              {stream.isLive && <p className="stream-viewers">{stream.viewers} watching</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedStreams;
