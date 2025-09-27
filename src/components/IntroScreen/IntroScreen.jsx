import React from 'react';
import AssessmentForm from '../AssessmentForm/AssessmentForm';
import CompletionScreen from '../CompletionScreen/CompletionScreen';
import './IntroScreen.css';

const IntroScreen = ({ 
  onStart, 
  showAssessment = false, 
  showCompletion = false,
  assessmentStep = 1, 
  totalSteps = 4,
  stepData = null,
  formData = {},
  onNext, 
  onBack,
  onHomepage
}) => {
  return (
    <div className="intro-screen">
      <div className="intro-container">
        <div className="intro-header">
          <h1 className="intro-title">
            Not Sure Where to Start with ESG Reporting? Let's Find Out.
          </h1>
          <p className="intro-description">
            Answer a few quick questions (2-3 minutes) and get a personalized snapshot of your company's ESG reporting readiness along with tailored next steps based on your size, goals, and challenges.
          </p>
        </div>

        {showCompletion ? (
          <CompletionScreen onHomepage={onHomepage} />
        ) : showAssessment ? (
          <AssessmentForm 
            currentStep={assessmentStep}
            totalSteps={totalSteps}
            stepData={stepData}
            formData={formData}
            onNext={onNext}
            onBack={onBack}
          />
        ) : (
          <div className="intro-content">
            <div className="content-boxes">
              <div className="content-box">
                <h2 className="column-title">Why take this assessment?</h2>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    Understand your ESG compliance position
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    Identify your key sustainability pain points
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    Get actionable guidance tailored to your business
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    No obligations — just insights
                  </li>
                </ul>
              </div>

              <div className="content-box">
                <h2 className="column-title">What You'll Get</h2>
                <p className="column-subtitle" style={{ marginTop: '0px' }}>After completing the assessment, you'll receive:</p>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    Your ESG Needs Snapshot (e.g., "Manual Starter | Compliance-Driven")
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    A set of custom next steps to accelerate your ESG journey
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">•</span>
                    Optionally, a link to book a free consultation with our experts
                  </li>
                </ul>
              </div>
            </div>

            <button className="cta-button" onClick={onStart}>
              Let's Begin
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default IntroScreen;
