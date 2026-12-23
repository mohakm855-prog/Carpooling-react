// src/api/vehicles.js
import { apiRequest, USE_MOCK } from './client';
import { mockApi } from './mockAdapter';

export const getVehicles = () => (USE_MOCK ? mockApi.getVehicles() : apiRequest('/vehicles'));
export const addVehicle = (payload) =>
  USE_MOCK ? mockApi.addVehicle(payload) : apiRequest('/vehicles', { method: 'POST', body: JSON.stringify(payload) });