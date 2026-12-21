
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Home,
  Pill,
  Bell,
  MapPin,
  Clock,
  Plus,
  Trash2,
  X
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

export default function Appointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    hospitalName: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: ""
  });

  const fetchAppointments = async () => {
    try {
      const response = await API.get("/appointments");
      setAppointments(response.data.appointments || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }
      setError(err.response?.data?.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addAppointment = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await API.post("/appointments", form);

      setForm({
        hospitalName: "",
        doctorName: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: ""
      });

      setShowForm(false);
      await fetchAppointments();
      alert("Appointment added successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add appointment");
    } finally {
      setSaving(false);
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    try {
      await API.patch(`/appointments/${id}/cancel`);
      await fetchAppointments();
      alert("Appointment cancelled");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to cancel appointment");
    }
  };

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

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
            <span className="eyebrow">TOTAL APPOINTMENTS</span>
            <h2>{appointments.length} Appointments</h2>
            <p>Manage your hospital visits</p>
          </div>
        </div>

        <h2 className="section-title">Upcoming Appointments</h2>

        {loading ? (
          <p>Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <p>No appointments found. Add your first appointment.</p>
        ) : (
          appointments.map((appointment) => (
            <div className="list-card" key={appointment._id}>
              <CalendarDays />

              <div>
                <b>{appointment.reason || "Hospital Appointment"}</b>
                <small>{appointment.hospitalName}</small>
                <small>{appointment.doctorName}</small>
                <small>{formatDate(appointment.appointmentDate)}</small>
                <small>{appointment.appointmentTime}</small>
                <small>Status: {appointment.status || "scheduled"}</small>
              </div>

              <button
                type="button"
                onClick={() => cancelAppointment(appointment._id)}
                title="Cancel appointment"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <h2 className="section-title">Hospital Information</h2>

        <div className="quick-card">
          <MapPin />
          <div>
            <b>Hospital Information</b>
            <small>Details are available in each appointment</small>
          </div>
        </div>

        <div className="quick-card">
          <Clock />
          <div>
            <b>Appointment Reminder</b>
            <small>View your scheduled appointment date and time</small>
          </div>
        </div>

        <button
          className="btn primary"
          type="button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} /> Add Appointment
        </button>

        {showForm && (
          <form onSubmit={addAppointment} className="list-card" style={{ display: "block", marginTop: "20px" }}>
            <h2>Add New Appointment</h2>

            <input
              name="hospitalName"
              placeholder="Hospital Name"
              value={form.hospitalName}
              onChange={handleChange}
              required
            />

            <input
              name="doctorName"
              placeholder="Doctor Name"
              value={form.doctorName}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
            />

            <input
              type="time"
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              required
            />

            <input
              name="reason"
              placeholder="Appointment Reason"
              value={form.reason}
              onChange={handleChange}
              required
            />

            <button className="btn primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Appointment"}
            </button>

            <button
              className="btn"
              type="button"
              onClick={() => setShowForm(false)}
            >
              <X size={16} /> Close
            </button>
          </form>
        )}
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
