
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Bell,
  Home,
  Pill,
  CalendarDays,
  MapPin,
  Siren,
  CheckCircle,
  Clock
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

export default function Notifications() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      const response = await API.get("/notifications");
      setNotifications(response.data.notifications || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      setError(
        err.response?.data?.message || "Failed to load notifications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "medicine":
        return <Pill />;
      case "appointment":
        return <CalendarDays />;
      case "success":
        return <CheckCircle />;
      case "alert":
      case "sos":
        return <Siren />;
      default:
        return <Bell />;
    }
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  return (
    <>
      <Header caregiver />

      <main className="dashboard-container">
        <h1 className="page-title">
          <Bell /> Notifications
        </h1>

        <div className="welcome">
          <div>
            <span className="eyebrow">STAY UPDATED</span>
            <h1>Recent Alerts</h1>
            <p>Important updates about your loved one.</p>
          </div>
        </div>

        <h2 className="section-title">All Notifications</h2>

        {loading ? (
          <p>Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <div className="quick-card">
            <CheckCircle />
            <div>
              <b>You're all caught up!</b>
              <small>No notifications available.</small>
            </div>
          </div>
        ) : (
          notifications.map((item) => (
            <div className="list-card" key={item._id}>
              <span className={`notification-type ${item.type || "alert"}`}>
                {getIcon(item.type)}
              </span>

              <div>
                <b>{item.title}</b>
                <small>{item.message}</small>
                <small>
                  <Clock size={13} />{" "}
                  {formatTime(item.createdAt || item.date)}
                </small>
                {item.isRead === false && (
                  <small style={{ color: "#2563eb" }}>New</small>
                )}
              </div>
            </div>
          ))
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <Link to="/caregiver" className="btn primary">
          Back to Dashboard
        </Link>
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
