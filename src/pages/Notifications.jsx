
import { Link, NavLink } from "react-router-dom";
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

export default function Notifications() {
  const notifications = [
    {
      icon: <Pill />,
      title: "Medicine Reminder",
      message: "Time to take Paracetamol 500mg.",
      time: "Today, 7:00 PM",
      type: "medicine"
    },
    {
      icon: <CalendarDays />,
      title: "Hospital Appointment",
      message: "General check-up appointment is coming up.",
      time: "December 22, 2026",
      type: "appointment"
    },
    {
      icon: <CheckCircle />,
      title: "Daily Check-in",
      message: "Ramasamy Ayya completed the daily check-in.",
      time: "Today",
      type: "success"
    },
    {
      icon: <Siren />,
      title: "Emergency Monitoring",
      message: "Emergency alert system is ready.",
      time: "Today",
      type: "alert"
    }
  ];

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

        <h2 className="section-title">
          All Notifications
        </h2>

        {notifications.map((item, index) => (
          <div className="list-card" key={index}>
            <span className={`notification-type ${item.type}`}>
              {item.icon}
            </span>

            <div>
              <b>{item.title}</b>
              <small>{item.message}</small>
              <small>
                <Clock size={13} /> {item.time}
              </small>
            </div>
          </div>
        ))}

        <div className="quick-card">
          <CheckCircle />
          <div>
            <b>You're all caught up!</b>
            <small>No new notifications in this demo.</small>
          </div>
        </div>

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
