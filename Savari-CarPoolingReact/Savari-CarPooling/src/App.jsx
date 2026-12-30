import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AuthPage from './pages/AuthPage';
import VehiclesPage from './pages/VehiclesPage';
import PublishRidePage from './pages/PublishRidePage';
import SearchRidesPage from './pages/SearchRidesPage';
import RideDetailPage from './pages/RideDetailPage';
import TripsPage from './pages/TripsPage';
import HomePage from './pages/HomePage';
import Footer from './components/Footer'
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-vh-100 bg-light">
          <Navbar />
          <Routes>
           <Route path="/" element={<HomePage />} />
           <Route path="/rides" element={<SearchRidesPage />} />
            <Route path="/login" element={<AuthPage />} />
           <Route path="/rides" element={<SearchRidesPage />} 
              path="/rides/:id"
              element={
                <ProtectedRoute>
                  <RideDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vehicles"
              element={
                <ProtectedRoute>
                  <VehiclesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/publish"
              element={
                <ProtectedRoute>
                  <PublishRidePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/trips"
              element={
                <ProtectedRoute>
                  <TripsPage />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
