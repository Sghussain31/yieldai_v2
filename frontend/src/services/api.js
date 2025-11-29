import { API_BASE_URL } from '../utils/constants';
import { getAuthToken } from './storageService';

const apiRequest = async (endpoint, method = 'GET', data = null, customHeaders = {}) => {
  const url = `${API_BASE_URL}/${endpoint}`;
  const token = await getAuthToken();

  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...customHeaders, // Allow overriding headers
    },
  };

  if (token) {
    options.headers.Authorization = `Bearer ${token}`;
  }

  if (data) {
    // If the content type is urlencoded, format the body accordingly
    if (options.headers['Content-Type'] === 'application/x-www-form-urlencoded') {
      options.body = new URLSearchParams(data).toString();
    } else {
      options.body = JSON.stringify(data);
    }
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({})); // Gracefully handle non-JSON error responses
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }
    const responseText = await response.text();
    return responseText ? JSON.parse(responseText) : {};
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

export default apiRequest;
