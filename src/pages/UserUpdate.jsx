
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  ArrowLeft
} from "lucide-react";

import { Logo } from "../components/Header";
import API from "../services/api";

export default function UserUpdate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    role: "senior"
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const response = await API.get("/auth/me");
      const user = response.data.user;

      setForm({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        age: user.age || "",
        address: user.address || "",
        role: user.role || "senior"
      });
    } catch (error) {
      alert(error.response?.data?.message || "Unable to load profile");

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }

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
      setSaving(true);

      const response = await API.put("/users/profile", {
        name: form.name,
        phone: form.phone,
        age: form.age ? Number(form.age) : undefined,
        address: form.address
      });

      if (response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }

      alert("Profile updated successfully!");
      navigate("/profile");

    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      alert(
        error.response?.data?.message ||
        "Profile update failed"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="auth-page">Loading profile...</div>;
  }

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Logo />

        <div className="brand-message">
          <h2>Update User</h2>
          <p>Keep your profile information updated.</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <Logo />

          <h2>Update User Details</h2>
          <p>Edit your information below.</p>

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
              placeholder="Email Address"
              readOnly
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
            <input
              value={
                form.role === "caregiver"
                  ? "Family / Caregiver"
                  : "Senior Citizen"
              }
              readOnly
            />
          </label>

          <button
            type="submit"
            className="btn primary full"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Updating..." : "Update User"}
          </button>

          <Link to="/profile" className="auth-bottom">
            <ArrowLeft size={16} /> Back to Profile
          </Link>
        </form>
      </div>
    </div>
  );
}
