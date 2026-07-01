import API from './axios';

// Get all videos (with optional category)
export const getVideos = (category = 'trending') => {
  return API.get(`/videos?category=${category}`);
};

// Get single video by id
export const getVideoById = (id) => {
  return API.get(`/videos/${id}`);
};

// Search videos
export const searchVideos = (query) => {
  return API.get(`/videos/search?q=${query}`);
};