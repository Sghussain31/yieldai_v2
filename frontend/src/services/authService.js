import apiRequest from './api';
import { getAuthToken, setAuthToken, removeAuthToken } from './storageService';

const login = async (username, password) => {
  try {
    const response = await apiRequest(
      'token',
      'POST',
      { username, password },
      { 'Content-Type': 'application/x-www-form-urlencoded' }
    );
    if (response.access_token) {
      await setAuthToken(response.access_token);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

const register = async (username, password) => {
  try {
    await apiRequest('register', 'POST', { username, password });
    return true;
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};

const logout = async () => {
  await removeAuthToken();
};

const getCurrentUser = async () => {
  try {
    const token = await getAuthToken();
    if (!token) return null;

    // Assuming a /users/me endpoint exists on the backend
    const user = await apiRequest('users/me'); 
    return user;
  } catch (error) {
    // If the token is invalid, the backend will return a 401, and apiRequest will throw.
    // We can catch this and ensure the user is logged out.
    await removeAuthToken();
    return null;
  }
};

const isAuthenticated = async () => {
  const user = await getCurrentUser();
  return user !== null;
};


export const authService = {
  login,
  register,
  logout,
  getCurrentUser,
  isAuthenticated,
};

