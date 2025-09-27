import React from 'react';

const AssessmentTest = () => {
  return (
    <div style={{ 
      padding: '40px', 
      textAlign: 'center',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }}>
      <h1 style={{ color: '#374151', marginBottom: '20px' }}>
        Assessment Test
      </h1>
      <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
        The assessment questions will be implemented here.
      </p>
    </div>
  );
};

export default AssessmentTest;
