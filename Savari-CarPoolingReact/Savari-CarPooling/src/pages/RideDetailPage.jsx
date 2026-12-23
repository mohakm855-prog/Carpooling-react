import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { createBookingHold } from '../api/bookings';
import { createRazorpayOrder, verifyRazorpayPayment } from '../api/payments';
import { getRideDetail } from '../api/rides';
import { USE_MOCK } from '../api/client';
import CountdownTimer from '../components/CountdownTimer';
import StopTimeline from '../components/StopTimeline';
import { formatDateTime, formatINR } from '../utils/detourHelper';

export default function RideDetailPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const fromId = params.get('from');
  const toId = params.get('to');

  const [ride, setRide] = useState(null);
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRideDetail(id, fromId, toId)
      .then(setRide)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id, fromId, toId]);

  const startHold = async () => {
    setError('');
    try {
      const held = await createBookingHold({
        rideId: ride.id,
        pickupCityId: ride.pickupCity.id,
        dropCityId: ride.dropCity.id,
      });
      setBooking(held);
    } catch (e) {
      setError(e.message);
    }
  };

  const payNow = async () => {
    setError('');
    try {
      const order = await createRazorpayOrder(booking.id);

      if (USE_MOCK || !window.Razorpay) {
        await verifyRazorpayPayment({ bookingId: booking.id, razorpayPaymentId: `pay_test_${Date.now()}` });
        setStatusMsg('Booking confirmed! (Mock Razorpay test mode)');
        setTimeout(() => navigate('/trips'), 1200);
        return;
      }

      const rzp = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Sawari',
        description: `${ride.pickupCity.name} → ${ride.dropCity.name}`,
        order_id: order.orderId,
        handler: async (res) => {
          try {
            await verifyRazorpayPayment({
              bookingId: booking.id,
              razorpayPaymentId: res.razorpay_payment_id,
              razorpaySignature: res.razorpay_signature,
            });
            setStatusMsg('Booking confirmed!');
            setTimeout(() => navigate('/trips'), 1200);
          } catch (verifyErr) {
            setError(verifyErr.message);
          }
        },
        theme: { color: '#0d9488' },
      });
      rzp.open();
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <div className="p-8 text-center text-sm text-slate-500">Loading ride...</div>;
  if (!ride) return <div className="p-8 text-center text-sm text-rose-600">{error || 'Ride not found.'}</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white border rounded-2xl p-6 space-y-5 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              {ride.pickupCity.name} → {ride.dropCity.name}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {ride.driverName} · {ride.vehicle.model} ({ride.vehicle.number})
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-teal-700">{formatINR(ride.fare)}</div>
            <div className="text-xs text-slate-500">Server-calculated ({ride.distanceKm} km)</div>
          </div>
        </div>

        <StopTimeline stops={ride.stops} pickupId={ride.pickupCity.id} dropId={ride.dropCity.id} />
        <p className="text-sm text-slate-600">Departure: {formatDateTime(ride.departureTime)}</p>

        {error && <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-sm">{error}</div>}
        {statusMsg && <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm">{statusMsg}</div>}

        {!booking ? (
          <button
            onClick={startHold}
            className="w-full py-2.5 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700"
          >
            Hold Seat for 10 Minutes & Proceed
          </button>
        ) : (
          <div className="border-t pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Seat held for you</span>
              <CountdownTimer
                expiryIso={booking.holdExpiryTime}
                onExpire={() => setError('Hold expired. Seat has been released.')}
              />
            </div>
            <button
              onClick={payNow}
              className="w-full py-2.5 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600"
            >
              Pay {formatINR(booking.fare)} with Razorpay (Test Mode)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}