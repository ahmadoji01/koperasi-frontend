import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { apiClient } from '@/services/api';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const { user, token, setAuth, clearAuth, isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<any>('/auth/login', {
        username,
        password,
      });

      if (response.data) {
        const { user, accessToken, refreshToken } = response.data;
        apiClient.setToken(accessToken);
        setAuth(user, accessToken, refreshToken);
        toast.success('Login berhasil');
        return true;
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login gagal');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    apiClient.clearToken();
    clearAuth();
    toast.success('Logout berhasil');
  };

  const register = async (username: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<any>('/auth/register', {
        username,
        email,
        password,
      });

      if (response.data) {
        const { user, accessToken, refreshToken } = response.data;
        apiClient.setToken(accessToken);
        setAuth(user, accessToken, refreshToken);
        toast.success('Registrasi berhasil');
        return true;
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registrasi gagal');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken && !isAuthenticated) {
      apiClient.setToken(storedToken);
    }
  }, []);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
    register,
  };
};