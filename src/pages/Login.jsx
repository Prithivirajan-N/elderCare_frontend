
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import { Logo } from "../components/Header";
import API from "../services/api";

export default function Login() {
  const [role, setRole] = useState("Senior Citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid login response from server");
      }

      // Save authentication details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Navigate based on backend user role
      if (user.role === "caregiver") {
        navigate("/caregiver");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          <div className="remember">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#forgot">Forgot Password?</a>
          </div>

          <button
            type="submit"
            className="btn primary full"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <ArrowRight size={18} />}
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
