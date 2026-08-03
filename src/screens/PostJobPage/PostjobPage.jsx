import React, { useState } from 'react';

function PostJobScreen({ onJobPosted }) {
  const [trade, setTrade] = useState('Plumbing');
  const [location, setLocation] = useState('');
  const [urgency, setUrgency] = useState('Today');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onJobPosted) onJobPosted({ trade, location, urgency });
    }, 1000);
  };

  return (
    <div className="screen-card">
      <h2 className="screen-title">Post a Job</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Select Trade</label>
          <select
            value={trade}
            onChange={(e) => setTrade(e.target.value)}
            className="form-select"
          >
            <option value="Plumbing">Plumbing</option>
            <option value="Electrical">Electrical</option>
            <option value="Carpentry">Carpentry</option>
            <option value="AC Repair">AC Repair</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Service Location</label>
          <input
            type="text"
            required
            placeholder="e.g. Ikeja, Lagos"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Urgency Level</label>
          <div className="urgency-grid">
            {['Today', 'This Week', 'Flexible'].map((level) => (
              <button
                type="button"
                key={level}
                onClick={() => setUrgency(level)}
                className={`btn-urgency ${urgency === level ? 'active' : ''}`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Submitting Request...' : 'Find Matches'}
        </button>
      </form>
    </div>
  );
}

export default PostJobScreen;