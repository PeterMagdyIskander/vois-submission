export const StepIndicator = ({ currentStep, totalSteps }) => (
  <div className="step-indicator">
    {Array.from({ length: totalSteps }, (_, index) => (
      <div
        key={index}
        className={`step ${index < currentStep ? 'completed' : ''} ${
          index === currentStep ? 'active' : ''
        }`}
      >
        {index < currentStep ? '✓' : index + 1}
      </div>
    ))}
  </div>
);