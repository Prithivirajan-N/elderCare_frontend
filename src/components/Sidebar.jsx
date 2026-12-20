
import { NavLink } from "react-router-dom";
import {
  Home,
  Pill,
  CalendarDays,
  Users,
  MapPin,
  Bell,
  Siren
} from "lucide-react";

export default function Sidebar({ caregiver = false }) {
  const seniorLinks = [
    { path: "/dashboard", label: "Dashboard", icon: Home },
    { path: "/medicines", label: "Medicines", icon: Pill },
    { path: "/appointments", label: "Appointments", icon: CalendarDays },
    { path: "/sos", label: "Emergency SOS", icon: Siren }
  ];

  const caregiverLinks = [
    { path: "/caregiver", label: "Dashboard", icon: Home },
    { path: "/location", label: "Live Location", icon: MapPin },
    { path: "/notifications", label: "Notifications", icon: Bell },
    { path: "/appointments", label: "Appointments", icon: CalendarDays }
  ];

  const links = caregiver ? caregiverLinks : seniorLinks;

  return (
    <aside className="sidebar">
      <nav>
        {links.map(({ path, label, icon: Icon }) => (
          <NavLink key={path} to={path}>
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
