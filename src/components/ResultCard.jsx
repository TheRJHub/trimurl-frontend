import React, { useState } from 'react';

const ResultCard = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);

  const brandedUrl = `http://trimurl/${result.shortUrl}`;
  const workingUrl = `http://localhost:8080/api/${result.shortUrl}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(brandedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  return (
    <div className="asymmetric-card animate-fade">
      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--text-white)' }}>
        Link <span style={{ color: 'var(--primary-teal)' }}>Ready</span>
      </h2>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-gray)', marginBottom: '0.75rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Branded Link
        </label>
        <div style={{ display: 'flex', gap: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border-glass)' }}>
          <a 
            href={workingUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ flex: 1, display: 'flex', alignItems: 'center', textDecoration: 'underline', color: 'var(--primary-amber)', fontWeight: 800, fontSize: '1.1rem' }}
          >
            {brandedUrl}
          </a>
          <button className="btn-chaicode" onClick={copyToClipboard} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', borderRadius: '4px' }}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      
      <div style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.01)', borderRadius: '4px', border: '1px solid var(--border-glass)' }}>
        <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Original:</p>
        <p style={{ fontWeight: 600, wordBreak: 'break-all', color: 'var(--text-white)', opacity: 0.8 }}>{result.originalUrl}</p>
      </div>

      <button className="btn-chaicode" onClick={onReset} style={{ marginTop: '2rem', width: '100%', background: 'transparent', color: 'var(--primary-teal)', border: '1px solid var(--primary-teal)', borderRadius: '4px' }}>
        Generate New Link
      </button>

      <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-gray)', fontStyle: 'italic' }}>
        * Branded with <span style={{ color: 'var(--primary-amber)' }}>Trimurl</span>
      </p>
    </div>
  );
};

export default ResultCard;
