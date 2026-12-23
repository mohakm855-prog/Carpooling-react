import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getCities } from '../api/cities';
import { searchRides } from '../api/rides';
import StopTimeline from '../components/StopTimeline';
import { formatDateTime, formatINR } from '../utils/detourHelper';
import sawariHeroImg from '../assets/sawari-hero-img.jpg';

export default function SearchRidesPage() {
  const [cities, setCities] = useState([]);
  const [query, setQuery] = useState({ fromCityId: '1', toCityId: '8', date: '', seats: 1 });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    getCities().then(setCities);
  }, []);

  const handleSearch = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      setResults(await searchRides(query));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4 sawari-universal-wrap">
      <div className="card border-0 shadow-sm rounded-4 bg-white sawari-universal-card">
        <div className="card-body p-4 p-md-5 d-grid gap-4">
          {/* Hero section */}
          <div className="row align-items-center g-4 pb-2 border-bottom">
            <div className="col-md-6">
              <span className="badge rounded-pill text-bg-light border mb-2 sawari-teal">
                Maharashtra Intercity Carpooling
              </span>
              <h1 className="display-6 fw-bold text-dark mb-3">
                Travel anywhere together. Spend smarter.
              </h1>
              <p className="text-muted mb-4">
                Share seats along forward highway stops with transparent per-km fares,
                10-minute seat holds, and instant test-mode Razorpay confirmation.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a href="#sawari-search" className="btn btn-teal px-4 py-2 fw-semibold">
                  Search rides
                </a>
                <Link to="/publish" className="btn btn-outline-teal px-4 py-2 fw-semibold">
                  Publish a ride
                </Link>
              </div>
            </div>
 
          <div className="col-md-6 overflow-hidden">
             <div className="sawari-hero-frame">
             <img
                src={sawariHeroImg}
                alt="Drivers and passengers sharing an intercity highway trip"
                className="sawari-hero-img"
    />
                 </div>
              </div>
          </div>

          {/* Search section */}
          <div id="sawari-search">
            <h2 className="h4 fw-bold mb-3">Find a Sawari Ride</h2>
            <div className="card border rounded-4 bg-light">
              <div className="card-body p-3">
                <form onSubmit={handleSearch} className="row g-2 align-items-center">
                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={query.fromCityId}
                      onChange={(e) => setQuery({ ...query, fromCityId: e.target.value })}
                    >
                      {cities.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={query.toCityId}
                      onChange={(e) => setQuery({ ...query, toCityId: e.target.value })}
                    >
                      {cities.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-2">
                    <input
                      type="date"
                      className="form-control"
                      value={query.date}
                      onChange={(e) => setQuery({ ...query, date: e.target.value })}
                    />
                  </div>
                  <div className="col-md-2">
                    <input
                      type="number"
                      min="1"
                      max="4"
                      className="form-control"
                      value={query.seats}
                      onChange={(e) => setQuery({ ...query, seats: e.target.value })}
                    />
                  </div>
                  <div className="col-md-2 d-grid">
                    <button className="btn btn-teal fw-semibold d-flex align-items-center justify-content-center gap-1">
                      <Search size={16} /> Search
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Status & results inside the same universal card */}
          {loading && <p className="text-muted small mb-0">Searching matching forward routes...</p>}

          {!loading && searched && results.length === 0 && (
            <div className="border rounded-4 bg-light text-center text-muted py-4 small">
              No rides found where pickup comes before drop. Try Pune to Lonavala or Pune to Mumbai.
            </div>
          )}

          {results.length > 0 && (
            <div className="d-grid gap-3">
              {results.map((ride) => (
                <div key={ride.id} className="card border rounded-4 bg-white">
                  <div className="card-body d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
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
                    <div className="text-md-end">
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
          )}
        </div>
      </div>
    </div>
  );
}