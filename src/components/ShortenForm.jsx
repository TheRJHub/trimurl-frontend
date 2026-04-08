import React, { useState } from 'react';

const ShortenForm = ({ onShorten, loading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    onShorten(url);
  };

  return (
    <div className="asymmetric-card">
      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--text-white)' }}>
        Shorten <span style={{ color: 'var(--primary-amber)' }}>Link</span>
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-gray)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Destination URL
          </label>
          <input
            type="url"
            placeholder="Paste your URL here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid var(--border-glass)',
              background: 'rgba(255,255,255,0.02)',
              fontSize: '1rem',
              color: 'var(--text-white)',
              outline: 'none',
              transition: 'var(--transition)'
            }}
          />
        </div>

        <button type="submit" className="btn-chaicode" disabled={loading}>
          {loading ? 'Optimizing...' : 'Get Magic Link'}
        </button>

        <p style={{ marginTop: '1rem', fontSize: '0.7rem', color: 'var(--text-gray)', textAlign: 'center' }}>
          Free forever. Open for everyone.
        </p>
      </form>
    </div>
  );
};

export default ShortenForm;
