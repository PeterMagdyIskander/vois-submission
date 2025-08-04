import { useState } from "react";
import { useForm } from "react-hook-form";
import { StepIndicator } from "./FormFields/StepIndicator";
import { FormField } from "./FormFields/FormField";

import './KYCForm.scss'; // We'll create this file next
const formFields = [
  {
    id: "full_name",
    label: "Full Name",
    type: "text",
    required: true,
  },
  {
    id: "gender",
    label: "Gender",
    type: "radio_buttons",
    options: ["Male", "Female", "Other"],
    required: true,
  },
  {
    id: "hobbies",
    label: "Hobbies",
    type: "multi_choice",
    options: ["Reading", "Traveling", "Sports", "Gaming"],
    min: 1,
    max: 3,
    required: true,
  },
  {
    id: "country",
    label: "Country of Residence",
    type: "drop_down",
    options: ["Egypt", "USA", "Germany", "Other"],
    required: true,
  },
  {
    id: "email",
    label: "Email Address",
    type: "text",
    required: true,
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "text",
    required: true,
  },
];

const KYCForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const questionsPerStep = 3;
  const totalSteps = Math.ceil(formFields.length / questionsPerStep);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm();

  const getCurrentStepFields = () => {
    const startIndex = currentStep * questionsPerStep;
    const endIndex = startIndex + questionsPerStep;
    return formFields.slice(startIndex, endIndex);
  };

  const validateCurrentStep = async () => {
    const currentFields = getCurrentStepFields();
    const fieldIds = currentFields.map((field) => field.id);
    const isValid = await trigger(fieldIds);
    return isValid;
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="kyc-container">
        <div className="kyc-form">
          <div className="success-message">
            <h2>Thank you!</h2>
            <p>Your KYC form has been submitted successfully.</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(0);
              }}
            >
              Submit Another Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="kyc-container">
      <div className="kyc-form">
        <div className="form-header">
          <h1>Know Your Customer</h1>
          <p>
            Step {currentStep + 1} of {totalSteps}
          </p>
          <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
        </div>

        <div>
          <div className="form-content">
            {getCurrentStepFields().map((field) => (
              <FormField
                key={field.id}
                field={field}
                register={register}
                control={control}
                errors={errors}
              />
            ))}
          </div>

          <div className="form-actions">
            {currentStep > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevious}
              >
                Previous
              </button>
            )}

            {currentStep < totalSteps - 1 ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleNext}
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmit(onSubmit)}
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KYCForm;
