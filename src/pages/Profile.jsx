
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

export default function Profile() {
  const navigate = useNavigate();

  function handleLogout() {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      navigate("/login");
    }
  }

  return (
    <>
      <Header />

      <main className="dashboard-container">
        <h1 className="page-title">
          <User /> My Profile
        </h1>

        <div className="person-card">
          <div className="person-avatar">👴</div>
          <div>
            <h2>Ramasamy Ayya</h2>
            <p>Senior Citizen</p>
            <span className="online-dot">● Active</span>
          </div>
        </div>

        <h2 className="section-title">Personal Information</h2>

        <div className="list-card">
          <User />
          <div>
            <b>Full Name</b>
            <small>Ramasamy Ayya</small>
          </div>
        </div>

        <div className="list-card">
          <Mail />
          <div>
            <b>Email Address</b>
            <small>ramasamy@example.com</small>
          </div>
        </div>

        <div className="list-card">
          <Phone />
          <div>
            <b>Mobile Number</b>
            <small>9876543210</small>
          </div>
        </div>

        <div className="list-card">
          <MapPin />
          <div>
            <b>Address</b>
            <small>Bhavani, Tamil Nadu</small>
          </div>
        </div>

        <div className="list-card">
          <ShieldCheck />
          <div>
            <b>Account Type</b>
            <small>Senior Citizen</small>
          </div>
        </div>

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
      </main>
    </>
  );
}
