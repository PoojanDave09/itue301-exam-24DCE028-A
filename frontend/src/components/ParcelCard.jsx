const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#d97706',
  'out-for-delivery': '#7c3aed',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const pillColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div>
          <span className="parcel-tracking">{trackingId}</span>
          {serviceType === 'express' && (
            <span className="express-tag">EXPRESS</span>
          )}
        </div>
        <span
          className="status-pill"
          style={{ backgroundColor: pillColor }}
        >
          {status}
        </span>
      </div>

      <div className="parcel-card-body">
        <p><strong>Destination:</strong> {destinationCity}</p>
        <p><strong>Weight:</strong> {weightKg} kg</p>
        <p><strong>Service:</strong> {serviceType}</p>
        <p><strong>Charge:</strong> ₹{charge}</p>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button
            type="button"
            className="btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
