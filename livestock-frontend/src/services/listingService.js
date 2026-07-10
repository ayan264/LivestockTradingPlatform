import api from './api';

export const listingService = {
  getAll: (params) => api.get('/listings', { params }),
  
  getById: (id) => api.get(`/listings/${id}`),
  
  create: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'images') {
        data.images.forEach(file => formData.append('images', file));
      } else {
        formData.append(key, data[key]);
      }
    });
    return api.post('/listings', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  
  update: (id, data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'images') {
        data.images.forEach(file => formData.append('images', file));
      } else {
        formData.append(key, data[key]);
      }
    });
    return api.put(`/listings/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  
  delete: (id) => api.delete(`/listings/${id}`),
  
  getMyListings: (params) => api.get('/listings/my-listings', { params }),
};

export const favoriteService = {
  toggle: (listingId) => api.post('/favorites', { listing_id: listingId }),
  getFavorites: (params) => api.get('/favorites', { params }),
};

export const userService = {
  getAll: (params) => api.get('/auth/users', { params }),
  update: (id, data) => api.put(`/auth/users/${id}`, data),
  delete: (id) => api.delete(`/auth/users/${id}`),
};