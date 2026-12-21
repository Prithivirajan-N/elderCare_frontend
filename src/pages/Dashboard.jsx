
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Pill,
  CalendarDays,
  Bell,
  CheckCircle,
  Phone,
  MapPin,
  ChevronRight
} from "lucide-react";

import Header from "../components/Header";
import SOSButton from "../components/SOSButton";
import API from "../services/api";

function DashboardLayout({ children }) {
  const items = [
    ["/dashboard", "Home", Home],
    ["/medicines", "Medicines", Pill],
    ["/appointments", "Appointments", CalendarDays],
    ["/notifications", "Alerts", Bell]
  ];

  return (
    <>
      <Header />
      <main className="dashboard-container">{children}</main>

      <div className="bottom-nav">
        {items.map(([path, label, Icon]) => (
          <NavLink key={path} to={path}>
            <Icon size={20} />
            <small>{label}</small>
          </NavLink>
        ))}
      </div>
    </>
  );
}

export default function Dashboard() {
  const [checked, setChecked] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await API.get("/auth/me");

        setUser(response.data.user);
      } catch (err) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setError("Session expired. Please login again.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>
      Loading dashboard...
    </p>;
  }

  if (!user) {
    return <p style={{ textAlign: "center", padding: "40px" }}>
      {error || "Unable to load user details"}
    </p>;
  }

  return (
    <DashboardLayout>
      <div className="welcome">
        <div>
          <span className="eyebrow">SENIOR DASHBOARD</span>
          <h1>Vanakkam, {user.name}! 👋</h1>
          <p>Stay Safe & Healthy!</p>
        </div>

        <span className="online-dot">● Online</span>
      </div>

      <div className="action-grid">
        <SOSButton />

        <button
          className="big-action ok-action"
          onClick={() => setChecked(true)}
        >
          <CheckCircle size={42} />
          <strong>{checked ? "I'm OK ✓" : "I'm OK"}</strong>
          <span>
            {checked ? "Check-in completed!" : "Daily Check-in →"}
          </span>
        </button>
      </div>

      <div className="small-grid">
        <Link to="/medicines" className="quick-card">
          <Pill />
          <div>
            <b>Medicine Reminders</b>
            <small>View your medicines</small>
          </div>
          <ChevronRight />
        </Link>

        <Link to="/appointments" className="quick-card">
          <CalendarDays />
          <div>
            <b>Hospital Appointment</b>
            <small>View your appointments</small>
          </div>
          <ChevronRight />
        </Link>
      </div>

      <h2 className="section-title">Quick Actions</h2>

      <div className="small-grid">
        <a className="quick-card" href={`tel:${user.phone || ""}`}>
          <Phone />
          <b>Call Family</b>
        </a>

        <Link className="quick-card" to="/location">
          <MapPin />
          <b>Share Location</b>
        </Link>
      </div>

      {checked && (
        <p className="success-message">
          ✓ Your daily check-in is completed successfully!
        </p>
      )}
    </DashboardLayout>
  );
}
