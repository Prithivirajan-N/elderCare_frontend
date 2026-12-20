
import { Link, NavLink } from "react-router-dom";
import { Heart, Bell } from "lucide-react";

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

      <Link to="/notifications" className="notification-icon">
        <Bell />
      </Link>

      <Link
  to="/profile"
  className="avatar"
  title="My Profile"
  aria-label="My Profile"
>
  R
</Link>
    </header>
  );
}
