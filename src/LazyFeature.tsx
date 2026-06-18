import React from 'react';

const LazyFeature: React.FC = () => {
  return (
    <div className="feature-card">
      <div className="feature-card__header">
        <div>
          <p className="eyebrow">Lazy-loaded demo</p>
          <h3>Deferred React content</h3>
        </div>
        <span className="badge">Live</span>
      </div>

      <div className="feature-grid">
        <div>
          <strong>Fast loading</strong>
          <p>Only load this panel once the user needs it.</p>
        </div>
        <div>
          <strong>Suspense support</strong>
          <p>The UI can show a fallback while the component loads.</p>
        </div>
        <div>
          <strong>Modern hooks</strong>
          <p>Works with transitions, deferred values, and memoization.</p>
        </div>
      </div>
    </div>
  );
};

export default LazyFeature;
