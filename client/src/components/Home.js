import React from 'react';

function Home({ setCurrentPage }) {
  return (
    <div className="container">
      <div className="header">
        <h1>🌾 Smart Agriculture Assistant</h1>
        <p>Your Digital Farming Companion</p>
      </div>

      <div className="button-grid">
        <button className="feature-button" onClick={() => setCurrentPage('scan')}>
          <span className="icon">📷</span>
          <span>Scan Crop</span>
          <small>Detect diseases instantly</small>
        </button>

        <button className="feature-button" onClick={() => setCurrentPage('voice')}>
          <span className="icon">🎙</span>
          <span>Voice Assistant</span>
          <small>Ask in your language</small>
        </button>

        <button className="feature-button" onClick={() => setCurrentPage('recommendations')}>
          <span className="icon">🧠</span>
          <span>Get Recommendations</span>
          <small>Fertilizer & Pesticide advice</small>
        </button>

        <button className="feature-button" onClick={() => setCurrentPage('weather')}>
          <span className="icon">🌦</span>
          <span>Weather Alert</span>
          <small>Location-based updates</small>
        </button>
      </div>
    </div>
  );
}

export default Home;
