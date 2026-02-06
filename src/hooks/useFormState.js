import { useState } from 'react';

/**
 * Custom hook for managing form state across components
 * Handles field values, errors, and submission state
 */
export function useFormState(initialState) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value,
    }));
    // Auto-clear error when user starts editing
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: '',
      }));
    }
  };

  const setFieldError = (fieldName, errorMsg) => {
    setErrors(prev => ({
      ...prev,
      [fieldName]: errorMsg,
    }));
  };

  const resetForm = () => {
    setFormData(initialState);
    setErrors({});
  };

  return {
    formData,
    setFormData,
    errors,
    setErrors,
    setFieldError,
    isSubmitting,
    setIsSubmitting,
    updateField,
    resetForm,
  };
}
