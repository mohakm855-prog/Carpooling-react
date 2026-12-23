export default function StopTimeline({ stops, pickupId, dropId }) {
  return (
    <div className="d-flex flex-wrap align-items-center gap-2 small">
      {stops.map((stop, idx) => {
        const isPickup = stop.id === pickupId;
        const isDrop = stop.id === dropId;
        const pillClass = isPickup
          ? 'stop-pill-pickup'
          : isDrop
          ? 'stop-pill-drop'
          : 'stop-pill-default';

        return (
          <div key={stop.id} className="d-flex align-items-center gap-2">
            <span className={`badge rounded-pill px-3 py-2 fw-medium ${pillClass}`}>
              {stop.name}
            </span>
            {idx < stops.length - 1 && <span className="text-muted">→</span>}
          </div>
        );
      })}
    </div>
  );
}