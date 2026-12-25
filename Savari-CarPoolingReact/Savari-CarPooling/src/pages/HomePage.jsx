import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import sawariHeroImg from '../assets/sawari-hero-img.jpg';
import { getCities } from '../api/cities';
import RideSearchForm from '../components/RideSearchForm';

export default function HomePage() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [query, setQuery] = useState({ fromCityId: '1', toCityId: '8', date: '', seats: 1 });

  useEffect(() => {
    getCities().then(setCities);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      from: query.fromCityId,
      to: query.toCityId,
      date: query.date || '',
      seats: String(query.seats || 1),
    });
    navigate(`/rides?${params.toString()}`);
  };

  return (
    <div className="container py-4 sawari-universal-wrap">
      <div className="card border-0 shadow-sm rounded-4 bg-white sawari-universal-card">
        <div className="card-body p-4 p-md-5 d-grid gap-4">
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

          <div id="sawari-search">
            <h2 className="h4 fw-bold mb-3">Find a Sawari Ride</h2>
            <div className="card border rounded-4 bg-light">
              <div className="card-body p-3">
                <RideSearchForm cities={cities} query={query} onChange={setQuery} onSubmit={handleSubmit} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}