
import { Link, NavLink } from "react-router-dom";
import {
  Pill,
  Home,
  CalendarDays,
  Bell
} from "lucide-react";

import Header from "../components/Header";
import MedicineCard from "../components/MedicineCard";

export default function Medicines() {
  return (
    <>
      <Header />

      <main className="dashboard-container">
        <h1 className="page-title">
          <Pill /> Medicine Reminders
        </h1>

        <div className="medicine-highlight">
          <span className="medicine-icon">💊</span>

          <div>
            <span className="eyebrow">NEXT MEDICINE</span>
            <h2>Paracetamol 500mg</h2>
            <p>Today at 7:00 PM</p>
          </div>
        </div>

        <h2 className="section-title">
          Upcoming Reminders
        </h2>

        <div className="medicine-list">
          <MedicineCard
            name="Vitamin D Tablet"
            date="Tomorrow"
            time="9:00 AM"
          />

          <MedicineCard
            name="BP Medicine"
            date="Dec 20"
            time="8:00 PM"
          />

          <MedicineCard
            name="Paracetamol 500mg"
            date="Today"
            time="7:00 PM"
          />
        </div>

        <div className="small-grid">
          <Link to="/appointments" className="quick-card">
            <CalendarDays />
            <b>View Appointments</b>
          </Link>
        </div>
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
