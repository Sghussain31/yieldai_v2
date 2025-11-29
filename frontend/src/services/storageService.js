import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({
  id: 'soil-advisory-storage',
});
export const setAuthToken = (token) => {
  try {
    storageService.set('auth_token', token);
  } catch (error) {
    console.error('Set auth token error:', error);
  }
};

export const getAuthToken = () => {
  try {
    return storageService.get('auth_token');
  } catch (error) {
    console.error('Get auth token error:', error);
    return null;
  }
};

export const removeAuthToken = () => {
  try {
    storageService.remove('auth_token');
  } catch (error) {
    console.error('Remove auth token error:', error);
  }
};


