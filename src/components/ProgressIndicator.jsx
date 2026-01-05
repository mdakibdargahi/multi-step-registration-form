import React from "react";

function ProgressIndicator({ currentStep, totalSteps }) {
  return (
    <div className="progress-indicator">
      <div className="steps">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index}
            className={`step ${index + 1 <= currentStep ? "active" : ""}`}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <div className="step-labels">
        <span>Personal Info</span>
        <span>Account Details</span>
        <span>Preferences</span>
        <span>Summary</span>
      </div>
    </div>
  );
}

export default ProgressIndicator;
