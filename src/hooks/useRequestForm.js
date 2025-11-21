import { useState } from 'react';

export const useRequestForm = (onSubmit) => {
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.description.trim()) {
      return { success: false, error: 'Por favor completa título y descripción' };
    }

    try {
      setSubmitting(true);
      const result = await onSubmit(formData);
      
      if (result.success) {
        setFormData({ title: '', description: '' }); 
      }
      
      return result;
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '' });
  };

  return {
    formData,
    submitting,
    handleChange,
    handleSubmit,
    resetForm
  };
};