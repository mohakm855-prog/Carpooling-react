// src/api/auth.js
import { apiRequest, USE_MOCK } from './client';
import { mockApi } from './mockAdapter';

export const registerUser = (payload) =>
  USE_MOCK ? mockApi.register(payload) : apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) });

export const loginUser = (payload) =>
  USE_MOCK ? mockApi.login(payload) : apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) });