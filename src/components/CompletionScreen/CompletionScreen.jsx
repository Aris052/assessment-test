import React from 'react';
import './CompletionScreen.css';

const CompletionScreen = ({ onHomepage }) => {
  return (
    <div className="completion-screen">
      <div className="completion-card">
        <div className="completion-icon">
          <div className="envelope">
            <div className="paper">
              <div className="checkmark">✓</div>
            </div>
          </div>
        </div>
        
        <h1 className="completion-title">All set!</h1>
        
        <div className="completion-message">
          <p>Your personalized ESG status report is on the way to your</p>
          <p>inbox.</p>
          <p>We'll follow up shortly with next steps to support your</p>
          <p>journey.</p>
        </div>
        
        <button className="homepage-button" onClick={onHomepage}>
          Go to Homepage
          <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default CompletionScreen;
