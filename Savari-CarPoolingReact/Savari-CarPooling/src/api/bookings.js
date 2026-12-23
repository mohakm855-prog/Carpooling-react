// src/api/bookings.js
import { apiRequest, USE_MOCK } from './client';
import { mockApi } from './mockAdapter';

export const createBookingHold = (payload) =>
  USE_MOCK ? mockApi.createBookingHold(payload) : apiRequest('/bookings', { method: 'POST', body: JSON.stringify(payload) });

export const cancelBooking = (bookingId) =>
  USE_MOCK ? mockApi.cancelBooking(bookingId) : apiRequest(`/bookings/${bookingId}/cancel`, { method: 'POST' });

export const getMyTrips = () => (USE_MOCK ? mockApi.getMyTrips() : apiRequest('/bookings/my-trips'));
