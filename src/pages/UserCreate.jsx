
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  Save
} from "lucide-react";

import { Logo } from "../components/Header";

export default function UserCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    role: "Senior Citizen"
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("New User:", form);

    alert("User created successfully! (Demo)");

    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Logo />

        <div className="brand-message">
          <h2>Add New User</h2>
          <p>Manage your ElderCare Connect users.</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <Logo />

          <h2>Create User</h2>
          <p>Enter the user's details below.</p>

          <label>
            <User size={18} />
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
            />
          </label>

          <label>
            <Mail size={18} />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
            />
          </label>

          <label>
            <Phone size={18} />
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Mobile Number"
              required
            />
          </label>

          <label>
            <User size={18} />
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Age"
              min="1"
              required
            />
          </label>

          <label>
            <MapPin size={18} />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              required
            />
          </label>

          <label>
            <User size={18} />
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="Senior Citizen">Senior Citizen</option>
              <option value="Family / Caregiver">
                Family / Caregiver
              </option>
            </select>
          </label>

          <button type="submit" className="btn primary full">
            <Save size={18} /> Create User
          </button>

          <Link to="/dashboard" className="auth-bottom">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </form>
      </div>
    </div>
  );
}
