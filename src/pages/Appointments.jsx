
import { Link, NavLink } from "react-router-dom";
import {
  CalendarDays,
  Home,
  Pill,
  Bell,
  MapPin,
  Clock,
  Plus
} from "lucide-react";

import Header from "../components/Header";

export default function Appointments() {
  return (
    <>
      <Header />

      <main className="dashboard-container">
        <h1 className="page-title">
          <CalendarDays /> Hospital Appointments
        </h1>

        <div className="medicine-highlight">
          <span className="medicine-icon">🏥</span>

          <div>
            <span className="eyebrow">NEXT APPOINTMENT</span>
            <h2>General Check-up</h2>
            <p>December 22, 2026</p>
          </div>
        </div>

        <h2 className="section-title">
          Upcoming Appointments
        </h2>

        <div className="list-card">
          <CalendarDays />
          <div>
            <b>General Check-up</b>
            <small>December 22, 2026</small>
          </div>
          <strong>10:00 AM</strong>
        </div>

        <div className="list-card">
          <CalendarDays />
          <div>
            <b>Heart Specialist</b>
            <small>December 28, 2026</small>
          </div>
          <strong>11:30 AM</strong>
        </div>

        <h2 className="section-title">
          Hospital Information
        </h2>

        <div className="quick-card">
          <MapPin />
          <div>
            <b>Government Hospital</b>
            <small>Bhavani, Tamil Nadu</small>
          </div>
        </div>

        <div className="quick-card">
          <Clock />
          <div>
            <b>Appointment Reminder</b>
            <small>Reminder before appointment</small>
          </div>
        </div>

        <button
          className="btn primary"
          type="button"
          onClick={() => alert("Add appointment feature - Demo")}
        >
          <Plus size={18} /> Add Appointment
        </button>
      </main>

      <div className="bottom-nav">
        <NavLink to="/dashboard">
          <Home size={20} />
          <small>Home</small>
        </NavLink>

        <NavLink to="/medicines">
          <Pill size={20} />
          <small>Medicines</small>
        </NavLink>

        <NavLink to="/appointments">
          <CalendarDays size={20} />
          <small>Appointments</small>
        </NavLink>

        <NavLink to="/notifications">
          <Bell size={20} />
          <small>Alerts</small>
        </NavLink>
      </div>
    </>
  );
}
