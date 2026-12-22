
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

import {
  Home,
  MapPin,
  Bell,
  CalendarDays,
  Phone,
  Heart,
  Activity,
  ShieldCheck,
  Siren,
  Clock,
  User
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

const SOCKET_URL = "https://eldercare-backend-bdiy.onrender.com";

export default function Caregiver() {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  const [seniors, setSeniors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liveAlert, setLiveAlert] = useState(null);

  // FETCH CAREGIVER PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/me");

        setUser(response.data.user);

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // FETCH LINKED SENIOR CITIZENS
  useEffect(() => {
    const fetchSeniors = async () => {
      try {
        const response = await API.get("/users/");

        setSeniors(response.data.users || []);

        console.log(
          "Linked senior citizens:",
          response.data.users
        );

      } catch (error) {
        console.error(
          "Failed to fetch linked seniors:",
          error.response?.data || error.message
        );
      }
    };

    fetchSeniors();
  }, []);

  // SOCKET.IO LIVE SOS NOTIFICATION
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket"]
    });

    socket.on("connect", () => {
      console.log(
        "Caregiver connected to SOS monitoring"
      );
    });

    socket.on("newNotification", (notification) => {
      console.log("New notification:", notification);

      if (notification.type === "sos") {
        setLiveAlert(notification);

        if (
          "Notification" in window &&
          Notification.permission === "granted"
        ) {
          new Notification("ElderCare SOS Emergency!", {
            body: notification.message
          });
        }
      }
    });

    socket.on("connect_error", (error) => {
      console.error(
        "Socket connection error:",
        error.message
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // BROWSER NOTIFICATION PERMISSION
  useEffect(() => {
    if (
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission();
    }
  }, []);

  function dismissAlert() {
    setLiveAlert(null);
  }

  if (loading) {
    return (
      <p style={{ textAlign: "center", padding: "40px" }}>
        Loading caregiver dashboard...
      </p>
    );
  }

  // SOS SENIOR DETAILS
  const senior = liveAlert?.senior;

  const seniorPhone =
    senior?.phone ||
    seniors.find(
      (item) =>
        item._id === senior?.id ||
        item._id === liveAlert?.relatedId
    )?.phone ||
    "";

  const location = liveAlert?.location || {};

  const locationText =
    location.address ||
    (
      location.latitude != null &&
      location.longitude != null
        ? `${location.latitude}, ${location.longitude}`
        : "Location not available"
    );

  return (
    <>
      <Header caregiver />

      <main className="dashboard-container">

        {/* WELCOME */}
        <div className="welcome">
          <div>
            <span className="eyebrow">
              CAREGIVER DASHBOARD
            </span>

            <h1>
              Welcome Back
              {user.name ? `, ${user.name}` : ""}! 👋
            </h1>

            <p>Monitor your loved one's safety.</p>
          </div>

          <span className="online-dot">
            ● Online
          </span>
        </div>

        {/* LIVE SOS ALERT */}
        {liveAlert && (
          <div
            className="list-card"
            style={{
              border: "2px solid #ef4444",
              background: "#fff1f2",
              padding: "20px",
              marginBottom: "24px",
              alignItems: "flex-start"
            }}
          >
            <Siren color="red" size={32} />

            <div style={{ flex: 1 }}>

              <h3
                style={{
                  color: "#dc2626",
                  margin: "0 0 12px"
                }}
              >
                {liveAlert.title || "Emergency SOS Alert"}
              </h3>

              <p>
                <b>Senior:</b>{" "}
                {senior?.name || "Senior Citizen"}
              </p>

              <p>
                <b>Phone:</b>{" "}
                {seniorPhone || "Not available"}
              </p>

              <p>
                <b>Emergency:</b>{" "}
                {liveAlert.message}
              </p>

              <p>
                <b>Location:</b>{" "}
                {locationText}
              </p>

              {liveAlert.createdAt && (
                <small>
                  <Clock
                    size={14}
                    style={{
                      display: "inline",
                      verticalAlign: "middle"
                    }}
                  />{" "}
                  {new Date(
                    liveAlert.createdAt
                  ).toLocaleString()}
                </small>
              )}

              {seniorPhone && (
                <a
                  href={`tel:${seniorPhone}`}
                  className="btn primary"
                  style={{
                    display: "inline-flex",
                    marginTop: "12px",
                    textDecoration: "none"
                  }}
                >
                  <Phone size={16} />
                  Call Senior
                </a>
              )}

              <button
                type="button"
                onClick={dismissAlert}
                className="btn secondary"
                style={{
                  marginTop: "12px",
                  marginLeft: "8px"
                }}
              >
                Dismiss
              </button>

            </div>
          </div>
        )}

        {/* LINKED SENIOR CITIZENS */}
        <h2 className="section-title">
          My Senior Citizens
        </h2>

        <div className="small-grid">

          {seniors.length > 0 ? (

            seniors.map((senior) => (
              <div
                className="quick-card"
                key={senior._id}
              >
                <Heart />

                <div>
                  <b>{senior.name}</b>

                  <small>Senior Citizen</small>

                  <small>
                    {senior.phone || "Phone not available"}
                  </small>

                  {senior.age && (
                    <small>
                      Age: {senior.age}
                    </small>
                  )}
                </div>

                {senior.phone && (
                  <a
                    href={`tel:${senior.phone}`}
                    aria-label={`Call ${senior.name}`}
                  >
                    <Phone size={18} />
                  </a>
                )}
              </div>
            ))

          ) : (

            <div className="quick-card">
              <User />

              <div>
                <b>No Senior Linked</b>

                <small>
                  Senior account not connected yet
                </small>
              </div>
            </div>

          )}

          <div className="quick-card">
            <Activity />

            <div>
              <b>Health Status</b>
              <small>Monitoring Active</small>
            </div>
          </div>

        </div>

        {/* QUICK MONITORING */}
        <h2 className="section-title">
          Quick Monitoring
        </h2>

        <div className="small-grid">

          <Link
            to="/location"
            className="quick-card"
          >
            <MapPin />

            <div>
              <b>Live Location</b>
              <small>View current location</small>
            </div>
          </Link>

          <Link
            to="/notifications"
            className="quick-card"
          >
            <Bell />

            <div>
              <b>Notifications</b>
              <small>View latest alerts</small>
            </div>
          </Link>

          <Link
            to="/appointments"
            className="quick-card"
          >
            <CalendarDays />

            <div>
              <b>Appointments</b>
              <small>Upcoming hospital visits</small>
            </div>
          </Link>

          {seniors.length > 0 && seniors[0].phone && (
            <a
              href={`tel:${seniors[0].phone}`}
              className="quick-card"
            >
              <Phone />

              <div>
                <b>Call Senior</b>
                <small>{seniors[0].phone}</small>
              </div>
            </a>
          )}

        </div>

        {/* SAFETY INFORMATION */}
        <h2 className="section-title">
          Safety Information
        </h2>

        <div className="list-card">
          <ShieldCheck />

          <div>
            <b>Emergency Monitoring</b>
            <small>
              Ready to receive SOS alerts
            </small>
          </div>

          <strong>Active</strong>
        </div>

        {!liveAlert && (
          <p className="success-message">
            ✓ No new emergency alerts.
          </p>
        )}

      </main>

      {/* BOTTOM NAVIGATION */}
      <div className="bottom-nav">

        <NavLink to="/caregiver">
          <Home size={20} />
          <small>Home</small>
        </NavLink>

        <NavLink to="/location">
          <MapPin size={20} />
          <small>Location</small>
        </NavLink>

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
