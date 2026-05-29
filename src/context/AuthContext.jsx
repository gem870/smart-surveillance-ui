import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api'; // Ensure this matches your API Axios instance path

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function verifySession() {
      const token = sessionStorage.getItem('surveillance_jwt');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.user);
      } catch (err) {
        console.error("Session verification failed:", err);
        sessionStorage.removeItem('surveillance_jwt');
      } finally {
        setLoading(false);
      }
    }
    verifySession();
  }, []);

  // --- REGISTER PIPELINE HOOK ---
  const register = async (username, email, password) => {
    // Sends credentials to your backend registration schema router
    const response = await api.post('/auth/register', { username, email, password });
    
    // Automatically capture returning flat payload arguments to initialize session
    const { token, userId, role, preferences } = response.data;
    
    sessionStorage.setItem('surveillance_jwt', token);
    
    const userData = { id: userId, username, role, preferences };
    setUser(userData);
    return userData;
  };

  const login = async (identifier, password) => {
    const response = await api.post('/auth/login', { identifier, password });
    const { token, userId, username, role, preferences } = response.data;
    
    sessionStorage.setItem('surveillance_jwt', token);
    
    const userData = { id: userId, username, role, preferences };
    setUser(userData);
    return userData;
  };

  const logout = () => {
    sessionStorage.removeItem('surveillance_jwt');
    setUser(null);
  };

  const updateUserPreferences = async (newLayout) => {
    try {
      const response = await api.patch('/users/preferences', { dashboardLayout: newLayout });
      setUser(prev => ({ ...prev, preferences: response.data.user.preferences }));
      return true;
    } catch (err) {
      console.error("Failed to persist layout:", err);
      return false;
    }
  };

  // --- PIPELINE HOOKS FOR USERS MANAGEMENT SECTION ---

  const getUsersList = async () => {
    const response = await api.get('/users');
    return response.data.users || response.data;
  };

  const generateToken = async (userId) => {
    const response = await api.post(`/users/${userId}/tokens`, {
      name: `Access-Key-${Date.now().toString().slice(-4)}`
    });
    return response.data;
  };

  const deleteToken = async (userId, tokenId) => {
    const response = await api.delete(`/users/${userId}/tokens/${tokenId}`);
    return response.data;
  };

  const changePassword = async (userId, newPassword) => {
    const response = await api.put(`/users/${userId}/password-override`, {
      password: newPassword
    });
    return response.data;
  };

  // --- NEW: PASSWORD RECOVERY HOOKS ---

  const sendResetOTP = async (email) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  };

  const verifyResetOTP = async (email, otp) => {
    const response = await api.post('/auth/verify-otp', { email, otp });
    return response.data;
  };

  const submitNewPassword = async (email, newPassword) => {
    const response = await api.post('/auth/reset-password', { email, newPassword });
    return response.data;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      register, 
      logout, // ◄ REMOVED: loginWithGoogle has been completely stripped out
      sendResetOTP,       // ◄ ADDED
      verifyResetOTP,     // ◄ ADDED
      submitNewPassword,  // ◄ ADDED
      updateUserPreferences,
      getUsersList,
      generateToken,
      deleteToken,
      changePassword,
      isAuthenticated: !!user 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);