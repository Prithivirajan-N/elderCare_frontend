
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  Save,
  Lock
} from "lucide-react";

import { Logo } from "../components/Header";
import API from "../services/api";

export default function UserCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    password: "",
    role: "senior"
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        age: form.age ? Number(form.age) : undefined,
        address: form.address,
        role: form.role
      });

      alert(response.data.message || "User created successfully!");

      navigate("/dashboard");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "User creation failed"
      );
    } finally {
      setLoading(false);
    }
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
            <Lock size={18} />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              minLength={6}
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
            />
          </label>

          <label>
            <MapPin size={18} />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
            />
          </label>

          <label>
            <User size={18} />
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="senior">Senior Citizen</option>
              <option value="caregiver">
                Family / Caregiver
              </option>
            </select>
          </label>

          <button
            type="submit"
            className="btn primary full"
            disabled={loading}
          >
            <Save size={18} />
            {loading ? "Creating..." : "Create User"}
          </button>

          <Link to="/dashboard" className="auth-bottom">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </form>
      </div>
    </div>
  );
}
