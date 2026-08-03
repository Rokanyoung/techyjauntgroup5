import React, { useState } from 'react';

const mockArtisans = [
  { id: 1, name: 'Suleiman Ibrahim', trade: 'Plumbing', distance: '1.2 km away', rating: 4.9, jobsDone: 34 },
  { id: 2, name: 'Emeka Okafor', trade: 'Plumbing', distance: '3.5 km away', rating: 4.7, jobsDone: 19 },
  { id: 3, name: 'Tunde Bakare', trade: 'Plumbing', distance: '5.1 km away', rating: 4.8, jobsDone: 52 },
];

function ArtisanFeedPage({ onSelectArtisan }) {
  const [artisans] = useState(mockArtisans);

  return (
    <div className="screen-card">
      <div className="header-bar">
        <h2 className="screen-title" style={{ margin: 0 }}>Nearby Artisans</h2>
        <span className="artisan-meta">Sorted by distance</span>
      </div>

      <div style={{ marginTop: '16px' }}>
        {artisans.map((artisan) => (
          <div key={artisan.id} className="artisan-card">
            <div className="artisan-header">
              <div>
                <h3 className="artisan-name">{artisan.name}</h3>
                <p className="artisan-details">{artisan.trade} • {artisan.distance}</p>
              </div>
              <span className="artisan-rating">★ {artisan.rating}</span>
            </div>
            <div className="artisan-footer">
              <span className="artisan-meta">{artisan.jobsDone} completed jobs</span>
              <button
                onClick={() => onSelectArtisan && onSelectArtisan(artisan)}
                className="btn-primary btn-sm"
              >
                Hire
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArtisanFeedPage;