import { Link, useNavigate } from 'react-router-dom';
import { CarFront, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top">
      <div className="container" style={{ maxWidth: '1040px' }}>
        <Link to="/rides" className="navbar-brand d-flex align-items-center gap-2 fw-bold sawari-teal">
          <CarFront size={24} />
          <span>Sawari</span>
        </Link>

        <div className="d-flex align-items-center gap-3 flex-wrap">
          <Link to="/rides" className="nav-link text-dark fw-medium">Find a Ride</Link>
          {user ? (
            <>
              <Link to="/publish" className="nav-link text-dark fw-medium">Publish Ride</Link>
              <Link to="/vehicles" className="nav-link text-dark fw-medium">Vehicles</Link>
              <Link to="/trips" className="nav-link text-dark fw-medium">My Trips</Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="btn btn-link text-danger text-decoration-none d-flex align-items-center gap-1 p-0 fw-medium"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-teal btn-sm px-3 py-2 fw-semibold">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}