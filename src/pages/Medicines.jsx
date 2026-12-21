
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Pill,
  Home,
  CalendarDays,
  Bell,
  Plus,
  X
} from "lucide-react";

import Header from "../components/Header";
import MedicineCard from "../components/MedicineCard";
import API from "../services/api";

export default function Medicines() {
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    dosage: "",
    time: "",
    date: "",
    instructions: ""
  });

  // FETCH MEDICINES
  const fetchMedicines = async () => {
    try {
      setError("");

      const response = await API.get("/medicines");

      setMedicines(response.data.medicines || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      setError(
        err.response?.data?.message ||
        "Unable to load medicines"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // ADD MEDICINE
  const addMedicine = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      await API.post("/medicines", {
        ...form,
        date: form.date || undefined
      });

      setForm({
        name: "",
        dosage: "",
        time: "",
        date: "",
        instructions: ""
      });

      setShowForm(false);

      await fetchMedicines();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to add medicine"
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE MEDICINE
  const deleteMedicine = async (id) => {
    if (!window.confirm("Delete this medicine?")) return;

    try {
      await API.delete(`/medicines/${id}`);

      setMedicines((previous) =>
        previous.filter((medicine) => medicine._id !== id)
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to delete medicine"
      );
    }
  };

  // MARK MEDICINE AS TAKEN
  const markTaken = async (id) => {
    try {
      setError("");

      const response = await API.patch(
        `/medicines/${id}/taken`
      );

      setMedicines((previous) =>
        previous.map((medicine) =>
          medicine._id === id
            ? response.data.medicine
            : medicine
        )
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update medicine"
      );
    }
  };

  return (
    <>
      <Header />

      <main className="dashboard-container">

        <h1 className="page-title">
          <Pill /> Medicine Reminders
        </h1>

        {/* MEDICINE SUMMARY */}
        <div className="medicine-highlight">
          <span className="medicine-icon">💊</span>

          <div>
            <span className="eyebrow">YOUR MEDICINES</span>

            <h2>{medicines.length} Medicines</h2>

            <p>
              Manage your daily medicine reminders
            </p>
          </div>
        </div>

        {/* ADD MEDICINE BUTTON */}
        <button
          className="btn primary"
          type="button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}

          {showForm ? "Close" : "Add Medicine"}
        </button>

        {/* ADD MEDICINE FORM */}
        {showForm && (
          <form
            onSubmit={addMedicine}
            className="auth-form"
            style={{ marginTop: "20px" }}
          >
            <h2>Add New Medicine</h2>

            <label>
              <input
                name="name"
                placeholder="Medicine Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <input
                name="dosage"
                placeholder="Dosage (e.g. 500mg)"
                value={form.dosage}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />
            </label>

            <label>
              <input
                name="instructions"
                placeholder="Instructions (optional)"
                value={form.instructions}
                onChange={handleChange}
              />
            </label>

            <button
              className="btn primary full"
              type="submit"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Medicine"}
            </button>
          </form>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <p style={{ color: "red", marginTop: "15px" }}>
            {error}
          </p>
        )}

        {/* MEDICINE LIST */}
        <h2 className="section-title">
          Upcoming Reminders
        </h2>

        {loading ? (
          <p>Loading medicines...</p>
        ) : medicines.length === 0 ? (
          <p>No medicines added yet.</p>
        ) : (
          <div className="medicine-list">
            {medicines.map((medicine) => (
              <MedicineCard
                key={medicine._id}
                id={medicine._id}
                name={`${medicine.name} - ${medicine.dosage}`}
                date={
                  medicine.date
                    ? new Date(
                        medicine.date
                      ).toLocaleDateString()
                    : "Today"
                }
                time={medicine.time}
                status={medicine.status}
                onTaken={markTaken}
                onDelete={deleteMedicine}
              />
            ))}
          </div>
        )}

        {/* APPOINTMENTS LINK */}
        <div className="small-grid">
          <Link
            to="/appointments"
            className="quick-card"
          >
            <CalendarDays />
            <b>View Appointments</b>
          </Link>
        </div>

      </main>

      {/* BOTTOM NAVIGATION */}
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
