import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCities, getCitySuggestions } from '../api/cities';
import { publishRide } from '../api/rides';
import { getVehicles } from '../api/vehicles';

export default function PublishRidePage() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [extraSearch, setExtraSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [form, setForm] = useState({
    vehicleId: '',
    startCityId: '1',
    destCityId: '8',
    departureTime: '',
    seats: 3,
    pricePerKm: 2.5,
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([getCities(), getVehicles()]).then(([c, v]) => {
      setCities(c);
      setVehicles(v);
      if (v[0]) setForm((f) => ({ ...f, vehicleId: String(v[0].id) }));
    });
  }, []);

  useEffect(() => {
    if (!form.startCityId || !form.destCityId || form.startCityId === form.destCityId) {
      setSuggestions([]);
      return;
    }
    getCitySuggestions(form.startCityId, form.destCityId, selectedIds)
      .then(setSuggestions)
      .catch((e) => setError(e.message));
  }, [form.startCityId, form.destCityId, selectedIds]);

  const toggleStop = (cityId) => {
    setSelectedIds((prev) =>
      prev.includes(cityId) ? prev.filter((id) => id !== cityId) : [...prev, cityId]
    );
  };

  const addExtraCity = () => {
    const match = cities.find(
      (c) => c.name.toLowerCase() === extraSearch.trim().toLowerCase()
    );
    if (!match) {
      setError('Only cities from the supported Maharashtra list are allowed in the MVP.');
      return;
    }
    const allowed = suggestions.some((s) => s.id === match.id);
    if (!allowed) {
      setError(`${match.name} exceeds the 1.3x detour limit for this route.`);
      return;
    }
    if (!selectedIds.includes(match.id)) setSelectedIds((prev) => [...prev, match.id]);
    setExtraSearch('');
    setError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await publishRide({ ...form, stopCityIds: selectedIds });
      navigate('/trips');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '820px' }}>
      <h1 className="h3 fw-bold mb-4">Publish a Ride</h1>
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <form onSubmit={onSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-medium small">Vehicle</label>
              <select
                required
                className="form-select"
                value={form.vehicleId}
                onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.model} ({v.number})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Departure Date & Time</label>
              <input
                required
                type="datetime-local"
                className="form-control"
                value={form.departureTime}
                onChange={(e) => setForm({ ...form, departureTime: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Start City</label>
              <select
                className="form-select"
                value={form.startCityId}
                onChange={(e) => {
                  setSelectedIds([]);
                  setForm({ ...form, startCityId: e.target.value });
                }}
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Destination City</label>
              <select
                className="form-select"
                value={form.destCityId}
                onChange={(e) => {
                  setSelectedIds([]);
                  setForm({ ...form, destCityId: e.target.value });
                }}
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Available Seats</label>
              <input
                type="number"
                min="1"
                max="6"
                className="form-control"
                value={form.seats}
                onChange={(e) => setForm({ ...form, seats: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Price per km (₹)</label>
              <input
                type="number"
                step="0.1"
                min="0.5"
                className="form-control"
                value={form.pricePerKm}
                onChange={(e) => setForm({ ...form, pricePerKm: e.target.value })}
              />
            </div>

            <div className="col-12 border-top pt-3 mt-2">
              <h2 className="h6 fw-semibold mb-2">
                Cities on the way (1.3× detour pruning, sorted forward)
              </h2>
              {suggestions.length === 0 ? (
                <p className="text-muted small">
                  Select different start and destination cities to see stops.
                </p>
              ) : (
                <div className="row g-2">
                  {suggestions.map((c) => {
                    const checked = selectedIds.includes(c.id);
                    return (
                      <div key={c.id} className="col-6 col-sm-4">
                        <label
                          className={`form-check border rounded-3 px-3 py-2 d-flex align-items-center gap-2 ${
                            checked ? 'border-success bg-success-subtle' : 'bg-white'
                          }`}
                          style={{ cursor: 'pointer' }}
                        >
                          <input
                            type="checkbox"
                            className="form-check-input m-0"
                            checked={checked}
                            onChange={() => toggleStop(c.id)}
                          />
                          <span className="small">{c.name}</span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="input-group mt-3">
                <input
                  placeholder="Search & add extra city from list"
                  className="form-control"
                  value={extraSearch}
                  onChange={(e) => setExtraSearch(e.target.value)}
                />
                <button
                  type="button"
                  onClick={addExtraCity}
                  className="btn btn-outline-teal fw-medium"
                >
                  Add City
                </button>
              </div>
            </div>

            <div className="col-12 d-grid mt-3">
              <button disabled={submitting} className="btn btn-teal fw-semibold py-2">
                {submitting ? 'Publishing...' : 'Publish Ride'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}