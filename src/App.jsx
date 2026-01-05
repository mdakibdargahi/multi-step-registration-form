import { useEffect, useState } from "react";
import ProgressIndicator from "./components/ProgressIndicator";
import PersonalInfo from "./components/steps/PersonalInfo";
import AccountDetails from "./components/steps/AccountDetails";
import Preferences from "./components/steps/Preferences";
import Summary from "./components/steps/Summary";

import "./App.css";

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("registrationData");
    return saved
      ? JSON.parse(saved)
      : {
          //step 1
          fullName: "",
          email: "",
          phone: "",
          //step 2
          username: "",
          password: "",
          confirmPassword: "",
          securityQuestion: "",
          securityAnswer: "",
          //step 3
          newsletter: false,
          theme: "light",
          notifications: true,
        };
  });

  //add validation logic
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem("registrationData", JSON.stringify(formData));
  }, [formData]);

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      username: "",
      password: "",
      confirmPassword: "",
      securityQuestion: "",
      securityAnswer: "",
      newsletter: false,
      theme: "light",
      notifications: true,
    });
    setCurrentStep(1);
    setErrors({});
    setIsSubmitted(false);
    localStorage.removeItem("registrationData");
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.fullName.trim()) newErrors.fullName = "Name is required"; // Use 'fullName' to match your state
        if (!formData.email.trim()) {
          newErrors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
          newErrors.email = "Invalid email format";
        }
        if (!formData.phone.trim())
          newErrors.phone = "Phone number is required";

        break;
      case 2:
        if (!formData.username.trim())
          newErrors.username = "Username is required";
        if (!formData.password) newErrors.password = "Password is required";
        if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = "Passwords do not match";
        }
        if (!formData.securityQuestion) newErrors.securityQuestion = "Required";
        if (!formData.securityAnswer?.trim())
          newErrors.securityAnswer = "Required";
        break;
      default:
        break;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const updateFormdata = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const totalSteps = 4;
  const nextStep = () => {
    const isValid = validateStep(currentStep);
    console.log("Validation Result:", isValid, "Errors:", errors); // Debugging line
    if (isValid && currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1); // Use functional update for safety
    }
  };
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  const handleSubmit = () => {
    if (validateStep(4)) {
      setIsSubmitted(true);
      // In a real app, you would send data to server here
      console.log("Form submitted:", formData);
      localStorage.removeItem("registrationData");
    }
  };

  if (isSubmitted) {
    return (
      <div className="app">
        <div className="success-message">
          <h2>🎉 Registration Successful!</h2>
          <p>Thank you for registering, {formData.name}!</p>
          <button onClick={resetForm}>Register Another User</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Registration Form</h1>
      <ProgressIndicator currentStep={currentStep} totalSteps={totalSteps} />
      <div className="form-container">
        {currentStep === 1 && (
          <PersonalInfo
            data={formData}
            updateData={updateFormdata}
            errors={errors}
          />
        )}
        {currentStep === 2 && (
          <AccountDetails
            data={formData}
            updateData={updateFormdata}
            errors={errors}
          />
        )}
        {currentStep === 3 && (
          <Preferences data={formData} updateData={updateFormdata} />
        )}
        {currentStep === 4 && <Summary data={formData} />}
      </div>
      <div className="navigation-buttons">
        {currentStep > 1 && <button onClick={prevStep}>Back</button>}
        {currentStep < totalSteps ? (
          <button onClick={nextStep}>Next</button>
        ) : (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
}

export default App;
