import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import sawariHeroImg from '../assets/sawari-hero-img.jpg';
import { getCities } from '../api/cities';
import RideSearchForm from '../components/RideSearchForm';
import { Route, Clock, ShieldCheck } from 'lucide-react';
import featureDriveImg from '../assets/sawari-drive.avif';
import featureSaveImg from '../assets/sawari-save.webp';

export default function HomePage() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [query, setQuery] = useState({ fromCityId: '', toCityId: '', date: '', seats: 1 });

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


        {/* 3 highlight cards below search */}
  <div className="row g-3 pt-2 border-top">
    <div className="col-md-4">
    <div className="card h-100 border rounded-4 bg-light">
      <div className="card-body p-3 p-md-4">
        <div className="d-inline-flex align-items-center justify-content-center rounded-3 bg-white border p-2 mb-3 sawari-teal">
          <Route size={20} />
        </div>
        <h3 className="h6 fw-bold mb-2">Smart Stopover Matching</h3>
        <p className="text-muted small mb-0">
          Pick up or drop off along forward highway stops with transparent per-km pricing and no unnecessary detours.
        </p>
      </div>
    </div>
    </div>

   <div className="col-md-4">
    <div className="card h-100 border rounded-4 bg-light">
      <div className="card-body p-3 p-md-4">
        <div className="d-inline-flex align-items-center justify-content-center rounded-3 bg-white border p-2 mb-3 sawari-teal">
          <Clock size={20} />
        </div>
        <h3 className="h6 fw-bold mb-2">10-Minute Seat Holds</h3>
        <p className="text-muted small mb-0">
          Your selected seat stays reserved for 10 minutes while you confirm, so nobody else snags it mid-checkout.
        </p>
      </div>
    </div>
   </div>

   <div className="col-md-4">
    <div className="card h-100 border rounded-4 bg-light">
      <div className="card-body p-3 p-md-4">
        <div className="d-inline-flex align-items-center justify-content-center rounded-3 bg-white border p-2 mb-3 sawari-teal">
          <ShieldCheck size={20} />
        </div>
        <h3 className="h6 fw-bold mb-2">Instant Confirmation</h3>
        <p className="text-muted small mb-0">
          Smooth Razorpay test-mode checkout with clear vehicle details and trip updates for both drivers and travellers.
        </p>
      </div>
    </div>
   </div>
</div>

{/* Two alternating image + text cards */}
<div className="d-grid gap-4 pt-2 border-top">
  {/* Card 1: Picture on Left, Text on Right */}
  <div className="card border rounded-4 bg-light overflow-hidden">
    <div className="card-body p-3 p-md-4">
      <div className="row align-items-center g-4">
        <div className="col-md-6 overflow-hidden">
          <div className="sawari-hero-frame">
            <img
              src={featureDriveImg}
              alt="Travellers sharing a ride along the highway"
              className="sawari-hero-img"
            />
          </div>
        </div>
        <div className="col-md-6">
          <span className="badge rounded-pill text-bg-light border mb-2 sawari-teal">
            For Travellers
          </span>
          <h3 className="h4 fw-bold text-dark mb-2">
            Comfortable intercity rides at fair prices
          </h3>
          <p className="text-muted mb-3">
            Book verified seats between Pune, Lonavala, Mumbai, and more with transparent
            per-km fares and clear stopover timelines before you pay.
          </p>
          <Link to="/rides" className="btn btn-teal px-4 py-2 fw-semibold">
            Find a Ride
          </Link>
        </div>
      </div>
    </div>
  </div>

  {/* Card 2: Text on Left, Picture on Right */}
  <div className="card border rounded-4 bg-light overflow-hidden">
    <div className="card-body p-3 p-md-4">
      <div className="row align-items-center g-4">
        <div className="col-md-6 order-md-2 overflow-hidden">
          <div className="sawari-hero-frame">
            <img
              src={featureSaveImg}
              alt="Driver sharing empty car seats to split fuel costs"
              className="sawari-hero-img"
            />
          </div>
        </div>
        <div className="col-md-6 order-md-1">
          <span className="badge rounded-pill text-bg-light border mb-2 sawari-teal">
            For Drivers
          </span>
          <h3 className="h4 fw-bold text-dark mb-2">
            Driving somewhere? Share your empty seats
          </h3>
          <p className="text-muted mb-3">
            Publish your route with intermediate highway stops, cut down fuel expenses,
            and manage bookings smoothly from your dashboard.
          </p>
          <Link to="/publish" className="btn btn-outline-teal px-4 py-2 fw-semibold">
            Publish a Ride
          </Link>
        </div>
      </div>
    </div>
  </div>
</div>
      </div>
    </div>
  );
}