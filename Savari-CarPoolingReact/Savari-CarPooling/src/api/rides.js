// src/api/rides.js
import { apiRequest, USE_MOCK } from './client';
import { mockApi } from './mockAdapter';

export const publishRide = (payload) =>
  USE_MOCK ? mockApi.publishRide(payload) : apiRequest('/rides', { method: 'POST', body: JSON.stringify(payload) });

export const searchRides = ({ fromCityId, toCityId, date, seats }) => {
  if (USE_MOCK) return mockApi.searchRides({ fromCityId, toCityId, date, seats });
  const qs = new URLSearchParams({ fromCityId, toCityId, date: date || '', seats: String(seats || 1) });
  return apiRequest(`/rides/search?${qs}`);
};

export const getRideDetail = (rideId, fromCityId, toCityId) => {
  if (USE_MOCK) return mockApi.getRideDetail(rideId, fromCityId, toCityId);
  const qs = new URLSearchParams({ fromCityId: fromCityId || '', toCityId: toCityId || '' });
  return apiRequest(`/rides/${rideId}?${qs}`);
};