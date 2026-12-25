import { useState } from 'react';
import { ArrowLeftRight, Search } from 'lucide-react';

export default function RideSearchForm({
  cities,
  query,
  onChange,
  onSubmit,
  submitLabel = 'Search',
}) {
  const [swapped, setSwapped] = useState(false);

  const handleSwap = () => {
    setSwapped((prev) => !prev);
    onChange({
      ...query,
      fromCityId: query.toCityId,
      toCityId: query.fromCityId,
    });
  };

  return (
    <form onSubmit={onSubmit} className="sawari-search-pill">
      <div className="row g-0 align-items-stretch">
        {/* From + Swap + To */}
        <div className="col-lg-6 d-flex align-items-center sawari-search-seg">
          <div className="flex-grow-1 min-w-0 pe-2">
            <label htmlFor="sawari-from-city" className="sawari-search-label">
              From
            </label>
            <select
              id="sawari-from-city"
              className="form-select form-select-sm sawari-search-control"
              value={query.fromCityId}
              onChange={(e) => onChange({ ...query, fromCityId: e.target.value })}
            >
              <option value="default">City or place</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            title="Swap From and To cities"
            aria-label="Swap From and To cities"
            className={`sawari-swap-btn mx-1 ${swapped ? 'is-swapped' : ''}`}
          >
            <ArrowLeftRight size={16} />
          </button>

          <div className="flex-grow-1 min-w-0 ps-2 border-start">
            <label htmlFor="sawari-to-city" className="sawari-search-label">
              To
            </label>
            <select
              id="sawari-to-city"
              className="form-select form-select-sm sawari-search-control"
              value={query.toCityId}
              onChange={(e) => onChange({ ...query, toCityId: e.target.value })}
            >
              <option value="City or place">City or place</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Departure */}
        <div className="col-6 col-lg-2 sawari-search-seg">
          <label htmlFor="sawari-departure" className="sawari-search-label">
            Departure
          </label>
          <input
            id="sawari-departure"
            type="date"
            className="form-control form-control-sm sawari-search-control"
            value={query.date}
            onChange={(e) => onChange({ ...query, date: e.target.value })}
          />
        </div>
{/*  
        Return (optional UI slot)
        <div className="col-6 col-lg-2 sawari-search-seg">
          <label htmlFor="sawari-return" className="sawari-search-label">
            Return
          </label>
          <input
            id="sawari-return"
            type="date"
            className="form-control form-control-sm sawari-search-control"
            value={query.returnDate || ''}
            onChange={(e) => onChange({ ...query, returnDate: e.target.value })}
          />
        </div>  */}

        {/* Passengers */}
        <div className="col-6 col-lg-2 sawari-search-seg">
          <label htmlFor="sawari-seats" className="sawari-search-label">
            Passengers
          </label>
          <select
            id="sawari-seats"
            className="form-select form-select-sm sawari-search-control"
            value={query.seats}
            onChange={(e) => onChange({ ...query, seats: Number(e.target.value) })}
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'seat' : 'seats'}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="col-12 col-lg-2 d-grid">
          <button
            type="submit"
            className="btn btn-teal fw-semibold sawari-search-submit d-flex align-items-center justify-content-center gap-2"
          >
            <Search size={18} />
            <span>{submitLabel}</span>
          </button>
        </div>
      </div>
    </form>
  );
}