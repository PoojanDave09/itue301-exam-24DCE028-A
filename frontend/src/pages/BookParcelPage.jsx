import { useState } from 'react';

const SAMPLE_HUBS = [
  { _id: 'hub-1', name: 'Anand Central Hub', city: 'Anand' },
  { _id: 'hub-2', name: 'Ahmedabad West Hub', city: 'Ahmedabad' },
];

export default function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState(SAMPLE_HUBS[0]._id);
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [message, setMessage] = useState('');

  // Derived during render (not stored in separate state)
  const parsedWeight = Number(weightKg);
  const validWeight = Number.isFinite(parsedWeight) && parsedWeight > 0 ? parsedWeight : 0;
  const baseCharge = 50 + 20 * validWeight;
  const estimatedCharge = Math.round(
    serviceType === 'express' ? baseCharge * 1.5 : baseCharge
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      `Ready to book parcel to ${destinationCity} (${validWeight} kg, ${serviceType}) — ₹${estimatedCharge}`
    );
  };

  return (
    <section className="page-card">
      <h1>Book a Parcel</h1>
      <p className="subtitle">Enter shipment details to calculate charges and book.</p>

      {message && <p className="success-text">{message}</p>}

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Origin Hub
          <select
            value={originHubId}
            onChange={(e) => setOriginHubId(e.target.value)}
          >
            {SAMPLE_HUBS.map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name} ({hub.city})
              </option>
            ))}
          </select>
        </label>

        <label>
          Destination City
          <input
            type="text"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            placeholder="e.g. Surat"
            required
          />
        </label>

        <label>
          Weight (kg)
          <input
            type="number"
            step="0.1"
            min="0.1"
            max="30"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            required
          />
        </label>

        <label>
          Service Type
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
          >
            <option value="standard">Standard</option>
            <option value="express">Express (1.5x)</option>
          </select>
        </label>

        <div className="estimate-box">
          Estimated charge: <strong>₹{estimatedCharge}</strong>
        </div>

        <button type="submit" className="btn-primary">
          Book Parcel
        </button>
      </form>
    </section>
  );
}
