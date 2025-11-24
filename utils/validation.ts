export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const regex = /^(\+62|62|0)[0-9]{9,12}$/;
  return regex.test(phone);
};

export const validateForm = (
  values: Record<string, any>,
  rules: Record<string, (value: any) => string | null>
): Record<string, string> => {
  const errors: Record<string, string> = {};

  Object.keys(rules).forEach((key) => {
    const error = rules[key](values[key]);
    if (error) {
      errors[key] = error;
    }
  });

  return errors;
};