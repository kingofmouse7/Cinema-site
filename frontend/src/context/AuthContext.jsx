import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const response = await axios.get('http://localhost:8000/api/auth/profile/', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(response.data);
        } catch (err) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          console.error('Ошибка проверки токена:', err);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setError('');
      const response = await axios.post('http://localhost:8000/api/auth/login/', {
        email,
        password
      });

      const { access, refresh, user: userData } = response.data;
      
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      setUser(userData);
      
      axios.defaults.headers.common['Authorization'] = `Bearer ${access}`;
      
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Ошибка входа. Проверьте данные.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const register = async (userData) => {
    try {
      setError('');
      const response = await axios.post('http://localhost:8000/api/auth/register/', userData);
      
      const { access, refresh, user: newUser } = response.data;
      
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      setUser(newUser);
      
      axios.defaults.headers.common['Authorization'] = `Bearer ${access}`;
      
      return { success: true };
    } catch (err) {
      const errors = err.response?.data || {};
      let errorMessage = 'Ошибка регистрации';
      
      if (typeof errors === 'object') {
        const firstError = Object.values(errors)[0];
        errorMessage = Array.isArray(firstError) ? firstError[0] : firstError || errorMessage;
      }
      
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setError('');
    window.location.href = '/';
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await axios.put(
        'http://localhost:8000/api/auth/profile/update_profile/',
        profileData
      );
      setUser(response.data);
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Ошибка обновления профиля';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const uploadAvatar = async (file) => {
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      
      const response = await axios.post(
        'http://localhost:8000/api/auth/profile/upload_avatar/',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          }
        }
      );
      
      setUser(prev => ({
        ...prev,
        avatar: response.data.avatar_url || prev.avatar
      }));
      
      return { success: true };
    } catch (err) {
      console.error('Ошибка загрузки аватара:', err);
      return { 
        success: false, 
        error: err.response?.data?.error || 'Ошибка загрузки аватара' 
      };
    }
  };

  const uploadBanner = async (file) => {
    try {
      const formData = new FormData();
      formData.append('profile_banner', file);
      
      const response = await axios.post(
        'http://localhost:8000/api/auth/profile/upload_banner/',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          }
        }
      );
      
      setUser(prev => ({
        ...prev,
        profile_banner: response.data.banner_url || prev.profile_banner
      }));
      
      return { success: true };
    } catch (err) {
      console.error('Ошибка загрузки баннера:', err);
      return { 
        success: false, 
        error: err.response?.data?.error || 'Ошибка загрузки баннера' 
      };
    }
  };

  const refreshToken = async () => {
    try {
      const refresh = localStorage.getItem('refresh_token');
      if (!refresh) return false;

      const response = await axios.post('http://localhost:8000/api/auth/token/refresh/', {
        refresh
      });

      const newAccessToken = response.data.access;
      localStorage.setItem('access_token', newAccessToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
      
      return true;
    } catch (err) {
      logout();
      return false;
    }
  };

  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          const refreshed = await refreshToken();
          if (refreshed) {
            originalRequest.headers.Authorization = `Bearer ${localStorage.getItem('access_token')}`;
            return axios(originalRequest);
          }
        }
        
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    uploadAvatar,
    uploadBanner,
    refreshToken,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};