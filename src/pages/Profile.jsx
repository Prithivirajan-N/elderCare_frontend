
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  LogOut,
  ShieldCheck
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/me");

        setUser(response.data.user);

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        setError("Unable to load profile details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  function handleLogout() {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  }

  const roleName =
    user.role === "caregiver" ? "Caregiver" : "Senior Citizen";

  return (
    <>
      <Header />

      <main className="dashboard-container">
        <h1 className="page-title">
          <User /> My Profile
        </h1>

        {loading ? (
          <p>Loading profile...</p>
        ) : (
          <>
            <div className="person-card">
              <div className="person-avatar">👴</div>

              <div>
                <h2>{user.name || "User"}</h2>
                <p>{roleName}</p>
                <span className="online-dot">● Active</span>
              </div>
            </div>

            <h2 className="section-title">
              Personal Information
            </h2>

            <div className="list-card">
              <User />
              <div>
                <b>Full Name</b>
                <small>{user.name || "Not provided"}</small>
              </div>
            </div>

            <div className="list-card">
              <Mail />
              <div>
                <b>Email Address</b>
                <small>{user.email || "Not provided"}</small>
              </div>
            </div>

            <div className="list-card">
              <Phone />
              <div>
                <b>Mobile Number</b>
                <small>{user.phone || "Not provided"}</small>
              </div>
            </div>

            <div className="list-card">
              <MapPin />
              <div>
                <b>Address</b>
                <small>{user.address || "Not provided"}</small>
              </div>
            </div>

            <div className="list-card">
              <ShieldCheck />
              <div>
                <b>Account Type</b>
                <small>{roleName}</small>
              </div>
            </div>

            {error && (
              <p style={{ color: "red" }}>{error}</p>
            )}

            <div className="small-grid">
              <Link to="/user/update" className="btn primary">
                <Edit size={18} /> Edit Profile
              </Link>

              <button
                type="button"
                className="btn secondary"
                onClick={handleLogout}
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </>
        )}
      </main>
    </>
  );
}
