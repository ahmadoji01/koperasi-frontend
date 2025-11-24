import { useState, useCallback } from 'react';

export const useForm = <T extends Record<string, any>>(
  initialValues: T,
  onSubmit?: (values: T) => Promise<void>
) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type } = e.target;
      setValues((prev) => ({
        ...prev,
        [name]: type === 'number' ? Number(value) : value,
      }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (onSubmit) {
        setIsSubmitting(true);
        try {
          await onSubmit(values);
          setValues(initialValues);
        } catch (error) {
          setErrors({ submit: (error as Error).message });
        } finally {
          setIsSubmitting(false);
        }
      }
    },
    [values, initialValues, onSubmit]
  );

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  return {
    values,
    setValues,
    errors,
    setErrors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  };
};