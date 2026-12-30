import { Link } from 'react-router-dom';
import { CarFront } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-top mt-auto">
      <div className="container py-4 sawari-universal-wrap">
        <div className="row g-4 align-items-start">
          <div className="col-md-5">
            <Link
              to="/"
              className="d-inline-flex align-items-center gap-2 text-decoration-none fw-bold fs-5 text-dark mb-2"
            >
              <CarFront size={22} className="sawari-teal" />
              <span>Sawari</span>
            </Link>
            <p className="text-muted small mb-0">
              Maharashtra intercity carpooling with forward highway stopovers,
              10-minute seat holds, and transparent per-km fares.
            </p>
          </div>

          <div className="col-6 col-md-3">
            <div className="fw-semibold small text-uppercase text-muted mb-2">
              Explore
            </div>
            <ul className="list-unstyled d-grid gap-1 small mb-0">
              <li><Link to="/" className="text-decoration-none text-dark">Home</Link></li>
              <li><Link to="/rides" className="text-decoration-none text-dark">Find a Ride</Link></li>
              <li><Link to="/publish" className="text-decoration-none text-dark">Publish a Ride</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-4">
            <div className="fw-semibold small text-uppercase text-muted mb-2">
              Account & Trips
            </div>
            <ul className="list-unstyled d-grid gap-1 small mb-0">
              <li><Link to="/vehicles" className="text-decoration-none text-dark">Vehicles</Link></li>
              <li><Link to="/trips" className="text-decoration-none text-dark">My Trips</Link></li>
              <li><Link to="/login" className="text-decoration-none text-dark">Sign in</Link></li>
            </ul>
          </div>
        </div>

        <hr className="my-3" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-muted">
          <span>© {year} Sawari. All rights reserved.</span>
          <span>Pune · Mumbai · Lonavala · Chhatrapati Sambhajinagar</span>
        </div>
      </div>
    </footer>
  );
}