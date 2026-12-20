
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Siren,
  MapPin,
  Clock,
  ArrowRight
} from "lucide-react";

export default function SOS() {
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  function handleCancel() {
    setSent(false);
    navigate("/dashboard");
  }

  return (
    <div className="sos-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        <ArrowRight className="back-arrow" />
      </button>

      <div className="siren-circle">
        <Siren size={75} />
      </div>

      <h1>{sent ? "Emergency Alert Sent!" : "Emergency Alert!"}</h1>

      <p>
        {sent
          ? "Your caregiver has been notified."
          : "Press the button below to alert your caregiver."}
      </p>

      <div className="location-box">
        <MapPin color="#e52c39" />
        <div>
          <b>Your Location</b>
          <p>11.1273° N, 78.5456° E</p>
          <Link to="/location">View on Map →</Link>
        </div>
      </div>

      <button
        className="cancel-alert"
        onClick={() => setSent(true)}
        disabled={sent}
      >
        {sent ? "Alert Sent ✓" : "🚨 Send Emergency Alert"}
      </button>

      {sent && (
        <button
          className="btn secondary"
          onClick={handleCancel}
        >
          Back to Dashboard
        </button>
      )}

      <p className="timer">
        <Clock />
        Alert status: {sent ? "Active" : "Waiting"}
      </p>
    </div>
  );
}
