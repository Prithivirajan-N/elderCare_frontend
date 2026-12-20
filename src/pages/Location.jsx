
import { Link, NavLink } from "react-router-dom";
import {
  MapPin,
  Home,
  Pill,
  CalendarDays,
  Bell,
  Navigation,
  Phone
} from "lucide-react";

import Header from "../components/Header";

export default function Location() {
  return (
    <>
      <Header caregiver />

      <main className="dashboard-container">
        <h1 className="page-title">
          <MapPin /> Live Location
        </h1>

        <div className="medicine-highlight">
          <span className="medicine-icon">
            <Navigation size={35} />
          </span>

          <div>
            <span className="eyebrow">SENIOR CITIZEN LOCATION</span>
            <h2>Ramasamy Ayya</h2>
            <p>Location sharing status: Active</p>
          </div>
        </div>

        <h2 className="section-title">Current Location</h2>

        <div className="location-box">
          <MapPin color="#e52c39" size={28} />

          <div>
            <b>Bhavani, Tamil Nadu</b>
            <p>11.1273° N, 78.5456° E</p>
            <small>Demo location – not live GPS</small>
          </div>
        </div>

        <div className="map-placeholder">
          <MapPin size={50} />
          <h3>Location Map</h3>
          <p>Live map integration will be added later.</p>
        </div>

        <h2 className="section-title">Emergency Contact</h2>

        <a href="tel:+910000000000" className="quick-card">
          <Phone />
          <div>
            <b>Call Caregiver</b>
            <small>Contact family member</small>
          </div>
        </a>

        <Link to="/notifications" className="btn primary">
          View Notifications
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
