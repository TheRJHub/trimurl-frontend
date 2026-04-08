import React, { useState, useEffect } from 'react';
import ShortenForm from './components/ShortenForm';
import ResultCard from './components/ResultCard';

const API_BASE_URL = 'http://localhost:8080/api';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const handleShorten = async (url) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: url, expiryDays: 7 }),
      });
      if (!response.ok) throw new Error('Backend error. Is MySQL running?');
      const data = await response.json();
      setResult(data);
      setHistory(prev => [data, ...prev.slice(0, 4)]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <div className="glow-amber"></div>
      <div className="glow-teal"></div>

      <header>
        <a href="/" className="logo">Trimurl</a>
        <nav>
          {/* Links removed as requested */}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content animate-fade">
          <h1 className="hero-h1">Shorten. Share. <span>Track.</span></h1>
          <p className="hero-p">
            Create clean, reliable short links in seconds. Built for speed, designed for simplicity.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#features" className="btn-chaicode" style={{ textDecoration: 'none' }}>Explore Features</a>
            <button className="btn-chaicode" style={{ background: 'transparent', color: 'var(--primary-teal)', border: '1px solid var(--primary-teal)', borderRadius: '4px' }}>Community</button>
          </div>
        </div>

        <div className="hero-tool animate-fade">
          {error && (
            <div style={{ color: '#ef4444', marginBottom: '1.5rem', fontWeight: 600 }}>
              ⚠️ {error}
            </div>
          )}

          {!result ? (
            <ShortenForm onShorten={handleShorten} loading={loading} />
          ) : (
            <ResultCard result={result} onReset={() => setResult(null)} />
          )}

          {history.length > 0 && !result && (
            <div id="history" style={{ marginTop: '3rem' }}>
              <h4 style={{ color: 'var(--primary-teal)', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '1.5rem', letterSpacing: '1px' }}>
                Recent Activity
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {history.map((item, i) => (
                  <div key={i} className="asymmetric-card" style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', borderRadius: '4px 16px 4px 16px' }}>
                    <span style={{ color: 'var(--primary-amber)', fontWeight: 800 }}>{item.shortUrl}</span>
                    <span style={{ color: 'var(--text-gray)', fontSize: '0.85rem' }}>{item.clickCount} clicks</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="features" className="features">
        <div style={{ marginBottom: '6rem' }}>
          <h2 className="section-h2" style={{ marginBottom: '3rem' }}>Current Features</h2>
          <div className="features-grid">
            <div className="feature-box">
              <h3>⚡ Lightning Fast</h3>
              <p>Your links open instantly, meaning your users never have to wait.</p>
            </div>
            <div className="feature-box">
              <h3>🔒 Privacy First</h3>
              <p>We don't track you. Your history disappears when you close the tab.</p>
            </div>
            <div className="feature-box">
              <h3>🏷️ Clean Branding</h3>
              <p>Turn long, messy URLs into neat, professional links in one click.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="section-h2" style={{ marginBottom: '3rem' }}>Upcoming Features</h2>
          <div className="features-grid">
            <div className="feature-box" style={{ borderColor: 'var(--primary-amber)', background: 'rgba(245, 158, 11, 0.05)' }}>
              <h3 style={{ color: 'var(--primary-amber)' }}>📱 QR Code Magic</h3>
              <p>Get a unique QR code for every link to share on posters, menus, or cards.</p>
            </div>
            <div className="feature-box" style={{ borderColor: 'var(--primary-amber)', background: 'rgba(245, 158, 11, 0.05)' }}>
              <h3 style={{ color: 'var(--primary-amber)' }}>🌐 Your Own Domain</h3>
              <p>Use your own custom brand name or special website domain for your links.</p>
            </div>
            <div className="feature-box" style={{ borderColor: 'var(--primary-amber)', background: 'rgba(245, 158, 11, 0.05)' }}>
              <h3 style={{ color: 'var(--primary-amber)' }}>☁️ Storage & Cloud</h3>
              <p>Save and organize all your favorite links in one easy-to-use personal dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ padding: '60px', textAlign: 'center', borderTop: '1px solid var(--border-glass)', background: 'rgba(0,0,0,0.8)' }}>
        <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>© 2026 Trimurl • By D.Rajat Kumar</p>
      </footer>
    </div>
  );
}

export default App;
