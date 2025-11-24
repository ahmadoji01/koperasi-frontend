import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatDate = (date: string | Date): string => {
  return format(new Date(date), 'dd MMMM yyyy', { locale: id });
};

export const formatDateTime = (date: string | Date): string => {
  return format(new Date(date), 'dd MMMM yyyy HH:mm', { locale: id });
};

export const formatTime = (date: string | Date): string => {
  return format(new Date(date), 'HH:mm', { locale: id });
};