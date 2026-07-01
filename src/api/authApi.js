import API from './axios';

// Get logged in user details
export const getMe = () => {
  return API.get('/auth/me');
};

// Change password
export const changePassword = (oldPassword, newPassword) => {
  return API.put('/auth/change-password', { oldPassword, newPassword });
};