
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Siren,
  MapPin,
  Clock,
  ArrowRight
} from "lucide-react";

import API from "../services/api";

export default function SOS() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [location, setLocation] = useState(null);
  const [caregiverNotified, setCaregiverNotified] = useState(false);

  const navigate = useNavigate();

  const getLocation = () => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        () => resolve(null),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  };

  const handleSOS = async () => {
    setLoading(true);
    setError("");

    try {
      const currentLocation = await getLocation();

      const response = await API.post("/sos", {
        latitude: currentLocation?.latitude,
        longitude: currentLocation?.longitude,
        message: "Emergency! I need help."
      });

      setLocation(currentLocation);
      setCaregiverNotified(response.data.caregiverNotified);
      setSent(true);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      setError(
        err.response?.data?.message || "Failed to send emergency alert. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  function handleCancel() {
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
          ? caregiverNotified
            ? "Your caregiver has been notified."
            : "Emergency recorded. Caregiver notification could not be confirmed."
          : "Press the button below to alert your caregiver."}
      </p>

      <div className="location-box">
        <MapPin color="#e52c39" />
        <div>
          <b>Your Location</b>

          {location ? (
            <p>
              {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
            </p>
          ) : (
            <p>Location unavailable</p>
          )}

          <Link to="/location">View on Map →</Link>
        </div>
      </div>

      {error && (
        <p style={{ color: "red", margin: "12px 0" }}>
          {error}
        </p>
      )}

      <button
        className="cancel-alert"
        onClick={handleSOS}
        disabled={sent || loading}
      >
        {loading
          ? "Sending Alert..."
          : sent
            ? "Alert Sent ✓"
            : "🚨 Send Emergency Alert"}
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
        Alert status: {sent ? "Active" : loading ? "Sending..." : "Waiting"}
      </p>
    </div>
  );
}
