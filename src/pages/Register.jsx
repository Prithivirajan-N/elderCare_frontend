
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import { Logo } from "../components/Header";

export default function Register() {
  const [role, setRole] = useState("Senior Citizen");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    alert("Registration demo successful!");

    navigate("/login");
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
            <input required placeholder="Full Name" />
          </label>

          <label>
            <Mail size={18} />
            <input
              type="email"
              required
              placeholder="Email Address"
            />
          </label>

          <label>
            <Phone size={18} />
            <input
              type="tel"
              required
              placeholder="Mobile Number"
            />
          </label>

          <label>
            <Lock size={18} />
            <input
              required
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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
            />
          </label>

          <label className="terms">
            <input type="checkbox" required />
            I agree to Terms & Privacy Policy
          </label>

          <button className="btn primary full">
            Register <ArrowRight size={18} />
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
