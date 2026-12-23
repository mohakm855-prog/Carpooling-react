
import { useEffect, useState } from 'react';
import { cancelBooking, getMyTrips } from '../api/bookings';
import { formatDateTime, formatINR } from '../utils/detourHelper';

export default function TripsPage() {
  const [data, setData] = useState({ booked: [], published: [] });
  const [tab, setTab] = useState('booked');
  const [error, setError] = useState('');

  const load = () => getMyTrips().then(setData).catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (bookingId) => {
    setError('');
    try {
      await cancelBooking(bookingId);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '940px' }}>
      <div className="d-flex gap-2 mb-4">
        <button
          onClick={() => setTab('booked')}
          className={`btn fw-semibold btn-sm px-3 py-2 ${tab === 'booked' ? 'btn-teal' : 'btn-outline-secondary bg-white'}`}
        >
          Booked Rides ({data.booked.length})
        </button>
        <button
          onClick={() => setTab('published')}
          className={`btn fw-semibold btn-sm px-3 py-2 ${tab === 'published' ? 'btn-teal' : 'btn-outline-secondary bg-white'}`} > Published Rides ({data.published.length}) </button> </div>  {error && <div className="alert alert-danger py-2 small">{error}</div>}  {tab === 'booked' ? ( <div className="d-grid gap-3"> {data.booked.length === 0 && <p className="text-muted small">No booked rides yet.</p>} {data.booked.map((b) => ( <div key={b.id} className="card border-0 shadow-sm rounded-3"> <div className="card-body d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2"> <div> <div className="fw-semibold"> {b.pickupCity.name} → {b.dropCity.name} </div> <div className="text-muted small"> {formatDateTime(b.departureTime)} · {formatINR(b.fare)} · Status: {b.status} {b.refundStatus !== 'NONE' && ` · Refund: ${b.refundStatus}`}
                  </div>
                </div>
                {['HELD', 'CONFIRMED'].includes(b.status) && (
                  <button
                    onClick={() => handleCancel(b.id)}
                    className="btn btn-outline-danger btn-sm"
                  >
                    Cancel (Full test refund)
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="d-grid gap-3">
          {data.published.length === 0 && <p className="text-muted small">No published rides yet.</p>}
          {data.published.map((r) => (
            <div key={r.id} className="card border-0 shadow-sm rounded-3">
              <div className="card-body d-flex align-items-center justify-content-between gap-2">
                <div>
                  <div className="fw-semibold">
                    {r.startCity.name} → {r.destCity.name}
                  </div>
                  <div className="text-muted small">
                    {formatDateTime(r.departureTime)} · {r.availableSeats} seats left · {r.bookings.length} confirmed bookings
                  </div>
                </div>
                <div className="text-end">
                  <div className="fw-bold sawari-teal">{formatINR(r.estimatedEarnings)}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Est. earnings (display only)
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}