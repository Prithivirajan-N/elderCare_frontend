
import { useState } from "react";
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
import MedicineCard from "../components/MedicineCard";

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
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="welcome">
        <div>
          <span className="eyebrow">SENIOR DASHBOARD</span>
          <h1>Vanakkam, Ramasamy Ayya! 👋</h1>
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
            <small>Next: Today, 7 PM</small>
          </div>
          <ChevronRight />
        </Link>

        <Link to="/appointments" className="quick-card">
          <CalendarDays />
          <div>
            <b>Hospital Appointment</b>
            <small>Dec 20, 2026</small>
          </div>
          <ChevronRight />
        </Link>
      </div>

      <h2 className="section-title">Quick Actions</h2>

      <div className="small-grid">
        <a className="quick-card" href="tel:+910000000000">
          <Phone />
          <b>Call Daughter</b>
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
