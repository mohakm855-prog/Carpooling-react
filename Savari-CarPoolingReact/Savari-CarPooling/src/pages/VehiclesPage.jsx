import { useEffect, useState } from 'react';
import { Car } from 'lucide-react';
import { addVehicle, getVehicles } from '../api/vehicles';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ model: '', number: '', seats: 3 });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      setVehicles(await getVehicles());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await addVehicle(form);
      setForm({ model: '', number: '', seats: 3 });
      await load();
    } catch (e2) {
      setError(e2.message);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '820px' }}>
      <h1 className="h3 fw-bold mb-4">Your Vehicles</h1>
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body">
          <form onSubmit={handleAdd} className="row g-2">
            <div className="col-md-4">
              <input
                required
                placeholder="Model (e.g. Ertiga)"
                className="form-control"
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <input
                required
                placeholder="Number (MH 12 AB 1234)"
                className="form-control"
                value={form.number}
                onChange={(e) => setForm({ ...form, number: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <input
                required
                type="number"
                min="1"
                max="6"
                className="form-control"
                value={form.seats}
                onChange={(e) => setForm({ ...form, seats: e.target.value })}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button className="btn btn-teal fw-semibold">Add</button>
            </div>
          </form>
        </div>
      </div>

      {loading ? (
        <p className="text-muted small">Loading vehicles...</p>
      ) : vehicles.length === 0 ? (
        <p className="text-muted small">No vehicles added yet.</p>
      ) : (
        <div className="row g-3">
          {vehicles.map((v) => (
            <div key={v.id} className="col-sm-6">
              <div className="card border-0 shadow-sm rounded-3">
                <div className="card-body d-flex align-items-center gap-3">
                  <Car size={30} className="sawari-teal" />
                  <div>
                    <div className="fw-semibold">{v.model}</div>
                    <div className="text-muted small">
                      {v.number} · {v.seats} seats
                    </div>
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