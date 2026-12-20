
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  MapPin,
  Bell,
  CalendarDays,
  Phone,
  Heart,
  Activity,
  ShieldCheck
} from "lucide-react";

import Header from "../components/Header";

export default function Caregiver() {
  return (
    <>
      <Header caregiver />

      <main className="dashboard-container">
        <div className="welcome">
          <div>
            <span className="eyebrow">CAREGIVER DASHBOARD</span>
            <h1>Welcome Back! 👋</h1>
            <p>Monitor your loved one's safety.</p>
          </div>

          <span className="online-dot">● Online</span>
        </div>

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

          <a href="tel:+910000000000" className="quick-card">
            <Phone />
            <div>
              <b>Call Senior</b>
              <small>Contact Ramasamy Ayya</small>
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

        <p className="success-message">
          ✓ No emergency alerts currently.
        </p>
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
