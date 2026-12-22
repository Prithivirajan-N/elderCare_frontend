
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  Users
} from "lucide-react";

import { Logo } from "../components/Header";
import API from "../services/api";

export default function Register() {
  const [role, setRole] = useState("Senior Citizen");
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Caregiver details
  const [caregiverName, setCaregiverName] = useState("");
  const [caregiverEmail, setCaregiverEmail] = useState("");
  const [caregiverPhone, setCaregiverPhone] = useState("");
  const [caregiverRelationship, setCaregiverRelationship] =
    useState("Son");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (
      role === "Senior Citizen" &&
      (!caregiverName ||
        !caregiverEmail ||
        !caregiverPhone)
    ) {
      setError("Please enter all caregiver details");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/register", {
        name,
        email,
        phone,
        password,

        role:
          role === "Family / Caregiver"
            ? "caregiver"
            : "senior",

        ...(role === "Senior Citizen" && {
          caregiverName,
          caregiverEmail,
          caregiverPhone,
          caregiverRelationship
        })
      });

      alert(
        response.data.message || "Registration successful!"
      );

      navigate("/login");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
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
          <h2>Care Today...<br />Safety Tomorrow...</h2>
          <p>Together for a Better Life ❤️</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <Logo />

          <h2>Create Your Account</h2>
          <p>Join us for a safer and healthier life</p>

          <div className="role-switch">
            {["Senior Citizen", "Family / Caregiver"].map((r) => (
              <button
                type="button"
                className={role === r ? "selected" : ""}
                onClick={() => setRole(r)}
                key={r}
              >
                {r}
              </button>
            ))}
          </div>

          <label>
            <User size={18} />
            <input
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label>
            <Mail size={18} />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            <Phone size={18} />
            <input
              type="tel"
              required
              placeholder="Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>

          <label>
            <Lock size={18} />
            <input
              required
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </label>

          <label>
            <Lock size={18} />
            <input
              required
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </label>

          {/* Caregiver details - Senior only */}
          {role === "Senior Citizen" && (
            <div className="caregiver-registration">
              <h3>
                <Users size={19} />
                Caregiver Details
              </h3>

              <p>
                Enter your family member details to connect
                their account.
              </p>

              <label>
                <User size={18} />
                <input
                  required
                  placeholder="Caregiver Name"
                  value={caregiverName}
                  onChange={(e) =>
                    setCaregiverName(e.target.value)
                  }
                />
              </label>

              <label>
                <Mail size={18} />
                <input
                  required
                  type="email"
                  placeholder="Caregiver Email Address"
                  value={caregiverEmail}
                  onChange={(e) =>
                    setCaregiverEmail(e.target.value)
                  }
                />
              </label>

              <label>
                <Phone size={18} />
                <input
                  required
                  type="tel"
                  placeholder="Caregiver Phone Number"
                  value={caregiverPhone}
                  onChange={(e) =>
                    setCaregiverPhone(e.target.value)
                  }
                />
              </label>

              <label>
                <Users size={18} />
                <select
                  value={caregiverRelationship}
                  onChange={(e) =>
                    setCaregiverRelationship(e.target.value)
                  }
                  required
                >
                  <option value="Son">Son</option>
                  <option value="Daughter">Daughter</option>
                  <option value="Relative">Relative</option>
                </select>
              </label>
            </div>
          )}

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          <label className="terms">
            <input type="checkbox" required />
            I agree to Terms & Privacy Policy
          </label>

          <button
            type="submit"
            className="btn primary full"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="auth-bottom">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
