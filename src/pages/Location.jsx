
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MapPin,
  Home,
  Pill,
  CalendarDays,
  Bell,
  Navigation,
  Phone,
  RefreshCw
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

export default function Location() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isSenior = user.role === "senior";

  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState("Waiting for location...");
  const [error, setError] = useState("");

  // SENIOR: Share GPS location
  useEffect(() => {
    if (!isSenior) return;

    if (!navigator.geolocation) {
      setError("GPS is not supported by this browser.");
      return;
    }

    let lastUpdate = 0;

    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const current = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };

        setLocation(current);
        setStatus("Location detected");

        // Send update every 10 seconds
        if (Date.now() - lastUpdate >= 10000) {
          lastUpdate = Date.now();

          try {
            await API.post("/location/update", current);
            setStatus("Location sharing active");
            setError("");
          } catch (err) {
            setStatus("Location detected, upload failed");
            setError(
              err.response?.data?.message || "Unable to upload location"
            );
          }
        }
      },
      () => {
        setError("Please allow location permission on your phone.");
        setStatus("Location permission required");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [isSenior]);

  // CAREGIVER: Fetch senior's latest location
  useEffect(() => {
    if (isSenior) return;

    const fetchLocation = async () => {
      try {
        const response = await API.get("/location/latest");

        const data = response.data.location;

        if (data) {
          setLocation({
            latitude: data.latitude,
            longitude: data.longitude
          });
          setStatus("Latest location received");
          setError("");
        } else {
          setStatus("Senior location not available yet");
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to fetch senior location"
        );
      }
    };

    fetchLocation();

    const interval = setInterval(fetchLocation, 10000);

    return () => clearInterval(interval);
  }, [isSenior]);

  const mapUrl = location
    ? `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
    : null;

  return (
    <>
      <Header caregiver={!isSenior} />

      <main className="dashboard-container">
        <h1 className="page-title">
          <MapPin /> Live Location
        </h1>

        <div className="medicine-highlight">
          <span className="medicine-icon">
            <Navigation size={35} />
          </span>

          <div>
            <span className="eyebrow">
              {isSenior ? "YOUR LOCATION" : "SENIOR CITIZEN LOCATION"}
            </span>
            <h2>{isSenior ? user.name : "Senior Citizen"}</h2>
            <p>{status}</p>
          </div>
        </div>

        <h2 className="section-title">Current Location</h2>

        <div className="location-box">
          <MapPin color="#e52c39" size={28} />

          <div>
            <b>
              {location ? "GPS Location" : "Location unavailable"}
            </b>

            {location && (
              <>
                <p>
                  {location.latitude.toFixed(6)}° N,
                  {" "}
                  {location.longitude.toFixed(6)}° E
                </p>

                <small>
                  Updated GPS coordinates
                </small>
              </>
            )}
          </div>
        </div>

        {error && (
          <p style={{ color: "red", margin: "12px 0" }}>
            {error}
          </p>
        )}

        <div className="map-placeholder">
          {location ? (
            <>
              <MapPin size={50} />
              <h3>Location Found</h3>
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="btn primary"
              >
                Open Google Maps
              </a>
            </>
          ) : (
            <>
              <MapPin size={50} />
              <h3>Waiting for GPS</h3>
              <p>
                {isSenior
                  ? "Allow location permission to share your GPS."
                  : "Waiting for the senior citizen to share their location."}
              </p>
            </>
          )}
        </div>

        <div className="quick-card">
          <RefreshCw />
          <div>
            <b>Location Sharing</b>
            <small>
              {isSenior
                ? "GPS updates while this page is open."
                : "Checking for new location every 10 seconds."}
            </small>
          </div>
        </div>

        {!isSenior && (
          <a href="tel:+910000000000" className="quick-card">
            <Phone />
            <div>
              <b>Call Caregiver</b>
              <small>Contact family member</small>
            </div>
          </a>
        )}

        <Link to="/notifications" className="btn primary">
          View Notifications
        </Link>
      </main>

      <div className="bottom-nav">
        <NavLink to={isSenior ? "/dashboard" : "/caregiver"}>
          <Home size={20} />
          <small>Home</small>
        </NavLink>

        {isSenior ? (
          <NavLink to="/medicines">
            <Pill size={20} />
            <small>Medicines</small>
          </NavLink>
        ) : (
          <NavLink to="/location">
            <MapPin size={20} />
            <small>Location</small>
          </NavLink>
        )}

        <NavLink to="/notifications">
          <Bell size={20} />
          <small>Alerts</small>
        </NavLink>

        <NavLink to="/appointments">
          <CalendarDays size={20} />
          <small>Appointments</small>
        </NavLink>
      </div>
    </>
  );
}
