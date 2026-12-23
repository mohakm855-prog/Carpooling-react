// src/api/cities.js
import { apiRequest, USE_MOCK } from './client';
import { mockApi } from './mockAdapter';

export const getCities = () => (USE_MOCK ? mockApi.getCities() : apiRequest('/cities'));
export const getCitySuggestions = (startId, destId, selectedIds = []) => {
  if (USE_MOCK) return mockApi.getCitySuggestions(startId, destId, selectedIds);
  const qs = new URLSearchParams({ startId, destId, selectedIds: selectedIds.join(',') });
  return apiRequest(`/cities/suggestions?${qs}`);
};