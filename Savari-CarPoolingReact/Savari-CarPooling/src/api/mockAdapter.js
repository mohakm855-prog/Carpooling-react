import { getDistance, getSuggestedCities, fitsDetourLimit, sortForward } from '../utils/detourHelper';

export const MOCK_CITIES = [
  { id: 1, name: 'Pune', lat: 18.5204, lng: 73.8567 },
  { id: 2, name: 'Pimpri-Chinchwad', lat: 18.6298, lng: 73.7997 },
  { id: 3, name: 'Talegaon Dabhade', lat: 18.7351, lng: 73.6756 },
  { id: 4, name: 'Lonavala', lat: 18.7557, lng: 73.4091 },
  { id: 5, name: 'Khopoli', lat: 18.7866, lng: 73.3463 },
  { id: 6, name: 'Panvel', lat: 18.9894, lng: 73.1175 },
  { id: 7, name: 'Navi Mumbai', lat: 19.033, lng: 73.0297 },
  { id: 8, name: 'Mumbai', lat: 19.076, lng: 72.8777 },
  { id: 9, name: 'Satara', lat: 17.6805, lng: 74.0183 },
  { id: 10, name: 'Karad', lat: 17.2891, lng: 74.1818 },
  { id: 11, name: 'Kolhapur', lat: 16.705, lng: 74.2433 },
  { id: 12, name: 'Shirur', lat: 18.8266, lng: 74.3746 },
  { id: 13, name: 'Ahmednagar', lat: 19.0948, lng: 74.748 },
  { id: 14, name: 'Chhatrapati Sambhajinagar', lat: 19.8762, lng: 75.3433 },
  { id: 15, name: 'Nashik', lat: 19.9975, lng: 73.7898 },
  { id: 16, name: 'Chakan', lat: 18.7606, lng: 73.8636 },
  { id: 17, name: 'Rajgurunagar', lat: 18.855, lng: 73.8842 },
  { id: 18, name: 'Narayangaon', lat: 19.1235, lng: 73.9721 },
  { id: 19, name: 'Sangamner', lat: 19.5771, lng: 74.207 },
  { id: 20, name: 'Sinnar', lat: 19.845, lng: 73.998 },
];

// Precomputed approximate road distances (km) simulating city_distances table
export const MOCK_DISTANCES = {
  '1-2': 15, '1-3': 35, '1-4': 65, '1-5': 80, '1-6': 110, '1-7': 125, '1-8': 150,
  '2-3': 20, '2-4': 50, '2-5': 65, '2-6': 95, '2-7': 110, '2-8': 135,
  '3-4': 30, '3-5': 45, '3-6': 75, '3-7': 90, '3-8': 115,
  '4-5': 15, '4-6': 45, '4-7': 60, '4-8': 85,
  '5-6': 30, '5-7': 45, '5-8': 70,
  '6-7': 18, '6-8': 40,
  '7-8': 28,
  '1-9': 112, '9-10': 55, '10-11': 75, '1-10': 167, '1-11': 235, '9-11': 125,
  '1-12': 68, '12-13': 55, '13-14': 115, '1-13': 122, '1-14': 235, '12-14': 170,
  '1-16': 30, '16-17': 15, '17-18': 35, '18-19': 65, '19-20': 42, '20-15': 30, '1-15': 210,
  // Cross-corridor distances (intentionally > 1.3x for pruning demos)
  '8-9': 255, '8-11': 375, '8-14': 335, '8-15': 168, '9-14': 330,
};

const cityById = (id) => MOCK_CITIES.find((c) => c.id === Number(id));
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

const state = {
  users: [{ id: 1, name: 'Aarav Kulkarni', email: 'aarav@sawari.in', password: 'password', phone: '9876543210' }],
  currentUserId: 1,
  vehicles: [{ id: 101, ownerId: 1, model: 'Maruti Ertiga', number: 'MH 12 AB 4567', seats: 4 }],
  rides: [
    {
      id: 201,
      driverId: 2,
      driverName: 'Rohan Deshmukh',
      vehicle: { model: 'Hyundai Creta', number: 'MH 14 XY 9988', seats: 3 },
      startCity: cityById(1),
      destCity: cityById(8),
      stops: [cityById(1), cityById(4), cityById(6), cityById(8)],
      departureTime: new Date(Date.now() + 26 * 3600 * 1000).toISOString(),
      availableSeats: 3,
      pricePerKm: 2.5,
      status: 'ACTIVE',
    },
    {
      id: 202,
      driverId: 3,
      driverName: 'Sneha Patil',
      vehicle: { model: 'Honda City', number: 'MH 12 CD 2211', seats: 2 },
      startCity: cityById(1),
      destCity: cityById(14),
      stops: [cityById(1), cityById(12), cityById(13), cityById(14)],
      departureTime: new Date(Date.now() + 18 * 3600 * 1000).toISOString(),
      availableSeats: 2,
      pricePerKm: 2.2,
      status: 'ACTIVE',
    },
  ],
  bookings: [],
};

export const mockApi = {
  async register({ name, email, password, phone }) {
    await delay();
    if (state.users.some((u) => u.email === email)) throw new Error('Email already registered');
    const user = { id: Date.now(), name, email, password, phone };
    state.users.push(user);
    state.currentUserId = user.id;
    return { token: `mock-jwt-${user.id}`, user: { id: user.id, name, email, phone } };
  },

  async login({ email, password }) {
    await delay();
    const user = state.users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password (try aarav@sawari.in / password)');
    state.currentUserId = user.id;
    return { token: `mock-jwt-${user.id}`, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } };
  },

  async getVehicles() {
    await delay();
    return state.vehicles.filter((v) => v.ownerId === state.currentUserId);
  },

  async addVehicle({ model, number, seats }) {
    await delay();
    const vehicle = { id: Date.now(), ownerId: state.currentUserId, model, number, seats: Number(seats) };
    state.vehicles.push(vehicle);
    return vehicle;
  },

  async getCities() {
    await delay(100);
    return MOCK_CITIES;
  },

  async getCitySuggestions(startId, destId, selectedIds = []) {
    await delay(120);
    return getSuggestedCities(MOCK_CITIES, MOCK_DISTANCES, Number(startId), Number(destId), selectedIds.map(Number));
  },

  async publishRide({ vehicleId, startCityId, destCityId, stopCityIds, departureTime, seats, pricePerKm }) {
    await delay();
    const vehicle = state.vehicles.find((v) => v.id === Number(vehicleId));
    if (!vehicle) throw new Error('Selected vehicle not found');

    const sId = Number(startCityId);
    const dId = Number(destCityId);
    for (const cid of stopCityIds) {
      if (!fitsDetourLimit(MOCK_DISTANCES, sId, dId, stopCityIds.filter((id) => id !== cid), cid)) {
        throw new Error('Selected stop exceeds the 1.3x detour limit.');
      }
    }

    const orderedStopIds = [sId, ...sortForward(MOCK_DISTANCES, sId, stopCityIds.map(Number)), dId];
    const ride = {
      id: Date.now(),
      driverId: state.currentUserId,
      driverName: state.users.find((u) => u.id === state.currentUserId)?.name || 'Driver',
      vehicle,
      startCity: cityById(sId),
      destCity: cityById(dId),
      stops: orderedStopIds.map(cityById),
      departureTime,
      availableSeats: Number(seats),
      pricePerKm: Number(pricePerKm),
      status: 'ACTIVE',
    };
    state.rides.unshift(ride);
    return ride;
  },

  async searchRides({ fromCityId, toCityId, seats = 1 }) {
    await delay();
    const fromId = Number(fromCityId);
    const toId = Number(toCityId);
    return state.rides
      .map((ride) => {
        const pickupIdx = ride.stops.findIndex((s) => s.id === fromId);
        const dropIdx = ride.stops.findIndex((s) => s.id === toId);
        if (pickupIdx === -1 || dropIdx === -1 || pickupIdx >= dropIdx) return null;
        if (ride.availableSeats < Number(seats)) return null;
        const dist = getDistance(MOCK_DISTANCES, fromId, toId);
        const serverFare = Math.round(dist * ride.pricePerKm);
        return { ...ride, pickupCity: cityById(fromId), dropCity: cityById(toId), distanceKm: dist, fare: serverFare };
      })
      .filter(Boolean);
  },

  async getRideDetail(rideId, fromCityId, toCityId) {
    await delay();
    const ride = state.rides.find((r) => r.id === Number(rideId));
    if (!ride) throw new Error('Ride not found');
    const fromId = Number(fromCityId || ride.startCity.id);
    const toId = Number(toCityId || ride.destCity.id);
    const dist = getDistance(MOCK_DISTANCES, fromId, toId);
    return { ...ride, pickupCity: cityById(fromId), dropCity: cityById(toId), distanceKm: dist, fare: Math.round(dist * ride.pricePerKm) };
  },

  async createBookingHold({ rideId, pickupCityId, dropCityId }) {
    await delay();
    const existing = state.bookings.find(
      (b) =>
        b.rideId === Number(rideId) &&
        b.travellerId === state.currentUserId &&
        ['HELD', 'CONFIRMED'].includes(b.status)
    );
    if (existing) throw new Error('MVP rule: you already have an active booking on this ride.');

    const ride = state.rides.find((r) => r.id === Number(rideId));
    if (!ride || ride.availableSeats < 1) throw new Error('No seats available on this ride.');

    const dist = getDistance(MOCK_DISTANCES, Number(pickupCityId), Number(dropCityId));
    const fare = Math.round(dist * ride.pricePerKm);
    const holdExpiryTime = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    ride.availableSeats -= 1;
    const booking = {
      id: Date.now(),
      rideId: ride.id,
      travellerId: state.currentUserId,
      pickupCity: cityById(pickupCityId),
      dropCity: cityById(dropCityId),
      departureTime: ride.departureTime,
      fare,
      status: 'HELD',
      holdExpiryTime,
      refundStatus: 'NONE',
    };
    state.bookings.unshift(booking);
    return booking;
  },

  async createRazorpayOrder(bookingId) {
    await delay();
    const booking = state.bookings.find((b) => b.id === Number(bookingId));
    if (!booking) throw new Error('Booking not found');
    return { orderId: `order_mock_${booking.id}`, amount: booking.fare * 100, currency: 'INR' };
  },

  async verifyRazorpayPayment({ bookingId, razorpayPaymentId }) {
    await delay();
    const booking = state.bookings.find((b) => b.id === Number(bookingId));
    if (!booking) throw new Error('Booking not found');

    if (Date.now() > new Date(booking.holdExpiryTime).getTime()) {
      booking.status = 'REFUNDED_LATE';
      booking.refundStatus = 'FULL_REFUND_INITIATED';
      throw new Error('Seat hold expired before payment arrived. Full test-mode refund has been initiated.');
    }

    booking.status = 'CONFIRMED';
    booking.paymentId = razorpayPaymentId || `pay_mock_${Date.now()}`;
    return booking;
  },

  async cancelBooking(bookingId) {
    await delay();
    const booking = state.bookings.find((b) => b.id === Number(bookingId));
    if (!booking) throw new Error('Booking not found');

    const hrsLeft = (new Date(booking.departureTime).getTime() - Date.now()) / 3600000;
    if (hrsLeft < 2) throw new Error('Cancellations are only allowed up to 2 hours before departure.');

    const ride = state.rides.find((r) => r.id === booking.rideId);
    if (ride) ride.availableSeats += 1;

    booking.status = 'CANCELLED';
    booking.refundStatus = booking.paymentId ? 'FULL_REFUND_TEST_MODE' : 'NONE';
    return booking;
  },

  async getMyTrips() {
    await delay();
    const booked = state.bookings.filter((b) => b.travellerId === state.currentUserId);
    const published = state.rides
      .filter((r) => r.driverId === state.currentUserId)
      .map((r) => {
        const rideBookings = state.bookings.filter((b) => b.rideId === r.id && b.status === 'CONFIRMED');
        const earnings = rideBookings.reduce((sum, b) => sum + b.fare, 0);
        return { ...r, bookings: rideBookings, estimatedEarnings: earnings };
      });
    return { booked, published };
  },
};