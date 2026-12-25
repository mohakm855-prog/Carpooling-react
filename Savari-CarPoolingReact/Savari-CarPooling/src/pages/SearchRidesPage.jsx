import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getCities } from '../api/cities';
import { searchRides } from '../api/rides';
import RideSearchForm from '../components/RideSearchForm';
import StopTimeline from '../components/StopTimeline';
import { formatDateTime, formatINR } from '../utils/detourHelper';

export default function SearchRidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cities, setCities] = useState([]);
  const [query, setQuery] = useState({
    fromCityId: searchParams.get('from') || '1',
    toCityId: searchParams.get('to') || '8',
    date: searchParams.get('date') || '',
    seats: Number(searchParams.get('seats') || 1),
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getCities().then(setCities);
  }, []);

  useEffect(() => {
    const fromCityId = searchParams.get('from') || '1';
    const toCityId = searchParams.get('to') || '8';
    const date = searchParams.get('date') || '';
    const seats = Number(searchParams.get('seats') || 1);

    setQuery({ fromCityId, toCityId, date, seats });
    setLoading(true);
    setError('');

    searchRides({ fromCityId, toCityId, date, seats })
      .then(setResults)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams({
      from: query.fromCityId,
      to: query.toCityId,
      date: query.date || '',
      seats: String(query.seats || 1),
    });
  };

  return (
    <div className="container py-4 sawari-universal-wrap">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <h1 className="h3 fw-bold mb-0">Find a Ride</h1>
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          Back to Home
        </Link>
      </div>

      <div className="card shadow-sm border-0 rounded-4 mb-4 bg-white">
        <div className="card-body p-3">
          <RideSearchForm
            cities={cities}
            query={query}
            onChange={setQuery}
            onSubmit={handleSubmit}
            submitLabel="Update"
          />
        </div>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}
      {loading && <p className="text-muted small">Searching matching forward routes...</p>}

      {!loading && !error && results.length === 0 && (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center text-muted py-4 small">
            No rides found where pickup comes before drop. Try Pune → Lonavala or Pune → Mumbai.
          </div>
        </div>
      )}

      <div className="d-grid gap-3">
        {results.map((ride) => (
          <div key={ride.id} className="card border-0 shadow-sm rounded-4 bg-white">
            <div className="card-body d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
              <div className="min-w-0">
                <div className="fw-semibold mb-2">
                  {ride.driverName}{' '}
                  <span className="text-muted fw-normal">
                    · {ride.vehicle.model} ({ride.vehicle.number})
                  </span>
                </div>
                <div className="mb-2">
                  <StopTimeline
                    stops={ride.stops}
                    pickupId={Number(query.fromCityId)}
                    dropId={Number(query.toCityId)}
                  />
                </div>
                <div className="text-muted small">
                  Departs {formatDateTime(ride.departureTime)} · {ride.distanceKm} km · {ride.availableSeats} seats left
                </div>
              </div>
              <div className="text-md-end shrink-0">
                <div className="fs-4 fw-bold sawari-teal mb-2">{formatINR(ride.fare)}</div>
                <Link
                  to={`/rides/${ride.id}?from=${query.fromCityId}&to=${query.toCityId}`}
                  className="btn btn-teal btn-sm px-3 py-2 fw-medium"
                >
                  View & Book
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}