
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Bell, LogOut } from "lucide-react";

export function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo-icon">
        <Heart size={25} fill="white" />
      </span>

      <span>
        ElderCare<br />Connect
      </span>
    </Link>
  );
}

export default function Header({ caregiver = false }) {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const initial = user.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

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

  return (
    <header className="header">
      <Logo />

      <nav>
        {caregiver ? (
          <>
            <NavLink to="/caregiver">Dashboard</NavLink>
            <NavLink to="/location">Location</NavLink>
            <NavLink to="/notifications">Notifications</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard">Home</NavLink>
            <NavLink to="/medicines">Medicines</NavLink>
            <NavLink to="/appointments">Appointments</NavLink>
          </>
        )}
      </nav>

      <Link
        to="/notifications"
        className="notification-icon"
        title="Notifications"
      >
        <Bell />
      </Link>

      <Link
        to="/profile"
        className="avatar"
        title="My Profile"
        aria-label="My Profile"
      >
        {initial}
      </Link>

      <button
        type="button"
        onClick={handleLogout}
        title="Logout"
        aria-label="Logout"
        className="logout-button"
      >
        <LogOut size={20} />
      </button>
    </header>
  );
}
