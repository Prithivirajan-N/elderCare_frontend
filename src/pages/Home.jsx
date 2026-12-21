
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  CalendarDays,
  Users,
  Siren,
  ArrowRight
} from "lucide-react";

import Header, { Logo } from "../components/Header";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (token && user) {
      if (user.role === "caregiver") {
        navigate("/caregiver", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    }
  }, [navigate]);

  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            SMART CARE • SAFE LIFE
          </span>

          <h1>
            Care Today,<br />
            Safety Tomorrow
          </h1>

          <p>Smart Care for Our Elders with Love ❤️</p>

          <div className="hero-actions">
            <Link to="/register" className="btn primary">
              Get Started <ArrowRight size={18} />
            </Link>

            <a href="#features" className="btn secondary">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1516307365426-bea591f05011?w=900"
            alt="Happy elderly couple"
          />
        </div>
      </section>

      <section className="features" id="features">
        {[
          [Siren, "Emergency SOS", "Quick emergency alerts"],
          [Heart, "Health Reminders", "Daily health check-ins"],
          [CalendarDays, "Hospital Support", "Appointment reminders"],
          [Users, "Family Connect", "Stay close to loved ones"]
        ].map(([Icon, title, desc]) => (
          <div className="feature-card" key={title}>
            <Icon size={30} />
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      <footer className="footer">
        <Logo />
        <p>Smart • Secure • Caring</p>
        <p>Together for a Better Life ❤️</p>
      </footer>
    </>
  );
}
