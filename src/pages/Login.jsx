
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

export default function Login() {
  const [role, setRole] = useState("Senior Citizen");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (role === "Family / Caregiver") {
      navigate("/caregiver");
    } else {
      navigate("/dashboard");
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

          <h2>Welcome Back!</h2>
          <p>Login to continue</p>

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
            <Mail size={18} />
            <input
              type="email"
              required
              placeholder="Email Address"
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

          <div className="remember">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#forgot">Forgot Password?</a>
          </div>

          <button className="btn primary full">
            Login <ArrowRight size={18} />
          </button>

          <div className="or">OR</div>

          <button
            type="button"
            className="google-btn"
            onClick={() => alert("Google login demo")}
          >
            🌐 Continue with Google
          </button>

          <p className="auth-bottom">
            Don't have an account?
            <Link to="/register"> Register Now</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
