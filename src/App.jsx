import { useState } from "react";
import IntroScreen from "./components/IntroScreen/IntroScreen";
import AssessmentForm from "./components/AssessmentForm/AssessmentForm";
import CompletionScreen from "./components/CompletionScreen/CompletionScreen";
import { assessmentSteps } from "./data/assessmentData";

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleStart = () => {
    setCurrentStep(1);
  };

  const handleNext = (stepData) => {
    const newFormData = { ...formData, ...stepData };
    setFormData(newFormData);
    
    if (currentStep === assessmentSteps.length) {
      // После последнего шага показываем экран завершения
      setCurrentStep(prev => prev + 1);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      setCurrentStep(0);
    }
  };

  const getCurrentStepData = () => {
    return assessmentSteps[currentStep - 1] || null;
  };

  const resetAssessment = () => {
    setCurrentStep(0);
    setFormData({});
    setIsCompleted(false);
  };

  const handleHomepage = () => {
    // Обновляем страницу как запросил пользователь
    window.location.reload();
  };

  return (
    <div>
      {currentStep === 0 ? (
        <IntroScreen onStart={handleStart} />
      ) : currentStep > assessmentSteps.length ? (
        <IntroScreen 
          onStart={handleStart}
          showCompletion={true}
          onHomepage={handleHomepage}
        />
      ) : (
        <IntroScreen 
          onStart={handleStart}
          showAssessment={true}
          assessmentStep={currentStep}
          totalSteps={assessmentSteps.length}
          stepData={getCurrentStepData()}
          formData={formData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default App;