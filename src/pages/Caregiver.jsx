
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
  Siren
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

const SOCKET_URL = "https://eldercare-backend-bdiy.onrender.com";

export default function Caregiver() {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  const [loading, setLoading] = useState(true);
  const [liveAlert, setLiveAlert] = useState(null);

  // Fetch caregiver profile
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

  // Socket.IO live SOS notification
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket"]
    });

    socket.on("newNotification", (notification) => {
      if (notification.type === "sos") {
        setLiveAlert(notification);
      }
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  function dismissAlert() {
    setLiveAlert(null);
  }

  return (
    <>
      <Header caregiver />

      <main className="dashboard-container">
        <div className="welcome">
          <div>
            <span className="eyebrow">CAREGIVER DASHBOARD</span>
            <h1>
              Welcome Back{user.name ? `, ${user.name}` : ""}! 👋
            </h1>
            <p>Monitor your loved one's safety.</p>
          </div>

          <span className="online-dot">● Online</span>
        </div>

        {/* LIVE SOS ALERT */}
        {liveAlert && (
          <div className="list-card">
            <Siren color="red" size={28} />

            <div>
              <b>{liveAlert.title || "Emergency SOS Alert"}</b>
              <small>
                {liveAlert.message || "Emergency help requested!"}
              </small>
            </div>

            <button
              type="button"
              onClick={dismissAlert}
              className="btn secondary"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="small-grid">
          <div className="quick-card">
            <Heart />
            <div>
              <b>Ramasamy Ayya</b>
              <small>Senior Citizen</small>
            </div>
          </div>

          <div className="quick-card">
            <Activity />
            <div>
              <b>Health Status</b>
              <small>Stable</small>
            </div>
          </div>
        </div>

        <h2 className="section-title">Quick Monitoring</h2>

        <div className="small-grid">
          <Link to="/location" className="quick-card">
            <MapPin />
            <div>
              <b>Live Location</b>
              <small>View current location</small>
            </div>
          </Link>

          <Link to="/notifications" className="quick-card">
            <Bell />
            <div>
              <b>Notifications</b>
              <small>View latest alerts</small>
            </div>
          </Link>

          <Link to="/appointments" className="quick-card">
            <CalendarDays />
            <div>
              <b>Appointments</b>
              <small>Upcoming hospital visits</small>
            </div>
          </Link>

          <a
            href={`tel:${user.phone || ""}`}
            className="quick-card"
          >
            <Phone />
            <div>
              <b>Call Senior</b>
              <small>
                {user.phone || "Contact family member"}
              </small>
            </div>
          </a>
        </div>

        <h2 className="section-title">Safety Information</h2>

        <div className="list-card">
          <ShieldCheck />
          <div>
            <b>Emergency Monitoring</b>
            <small>Ready to receive SOS alerts</small>
          </div>
          <strong>Active</strong>
        </div>

        {!liveAlert && (
          <p className="success-message">
            ✓ No new emergency alerts.
          </p>
        )}
      </main>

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
