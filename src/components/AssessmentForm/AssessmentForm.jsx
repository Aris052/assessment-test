import React, { useState, useEffect } from 'react';
import './AssessmentForm.css';

const AssessmentForm = ({ currentStep, totalSteps, stepData, formData, onNext, onBack }) => {
  const [currentStepData, setCurrentStepData] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSelectChange = (field, value) => {
    setCurrentStepData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      onNext(currentStepData);
      setIsAnimating(false);
    }, 200);
  };

  const handleBack = () => {
    setIsAnimating(true);
    setTimeout(() => {
      onBack();
      setIsAnimating(false);
    }, 200);
  };

  useEffect(() => {
    setIsAnimating(false);
  }, [currentStep]);

  if (!stepData) {
    return <div>Loading...</div>;
  }

  return (
    <div className={`assessment-form ${isAnimating ? 'fade-out' : ''}`}>
      <div className="progress-indicator">
        <span className="progress-text">{currentStep}/{totalSteps}</span>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${(currentStep / totalSteps) * 100}%`,
              '--progress-width': `${(currentStep / totalSteps) * 100}%`
            }}
          ></div>
        </div>
      </div>

      <h1 className="form-title">{stepData.title}</h1>
      {stepData.subtitle && (
        <p className="form-subtitle">{stepData.subtitle}</p>
      )}

      <div className="form-card">
        {stepData.isContactForm ? (
          <>
            {stepData.questions.map((question) => (
              <div key={question.id} className="form-group">
                <label className="form-label">{question.label}</label>
                <select 
                  className="form-select"
                  value={currentStepData[question.id] || formData[question.id] || ''}
                  onChange={(e) => handleSelectChange(question.id, e.target.value)}
                >
                  <option value="">Select...</option>
                  {question.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            
            <div className="contact-form">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input 
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={currentStepData.name || formData.name || ''}
                  onChange={(e) => handleSelectChange('name', e.target.value)}
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email</label>
                <input 
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={currentStepData.email || formData.email || ''}
                  onChange={(e) => handleSelectChange('email', e.target.value)}
                />
              </div>
            </div>
          </>
        ) : (
          stepData.questions.map((question) => (
            <div key={question.id} className="form-group">
              <label className="form-label">{question.label}</label>
              <select 
                className="form-select"
                value={currentStepData[question.id] || formData[question.id] || ''}
                onChange={(e) => handleSelectChange(question.id, e.target.value)}
              >
                <option value="">Select...</option>
                {question.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ))
        )}

        <div className={`form-navigation ${currentStep === 1 ? 'center-only' : ''}`}>
          {currentStep > 1 && (
            <button className="back-button" onClick={handleBack}>
              ← Previous
            </button>
          )}
          <button className="next-button" onClick={handleNext}>
            {currentStep === totalSteps ? 'Submit' : 'Next'}
            {currentStep !== totalSteps && <span className="arrow">→</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssessmentForm;
