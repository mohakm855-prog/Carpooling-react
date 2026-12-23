// src/api/payments.js
import { apiRequest, USE_MOCK } from './client';
import { mockApi } from './mockAdapter';

export const createRazorpayOrder = (bookingId) =>
  USE_MOCK
    ? mockApi.createRazorpayOrder(bookingId)
    : apiRequest('/payments/razorpay/order', { method: 'POST', body: JSON.stringify({ bookingId }) });

export const verifyRazorpayPayment = (payload) =>
  USE_MOCK
    ? mockApi.verifyRazorpayPayment(payload)
    : apiRequest('/payments/razorpay/verify', { method: 'POST', body: JSON.stringify(payload) });