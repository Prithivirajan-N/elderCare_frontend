
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SOS from "./pages/SOS";
import Medicines from "./pages/Medicines";
import Appointments from "./pages/Appointments";
import Caregiver from "./pages/Caregiver";
import Location from "./pages/Location";
import Notifications from "./pages/Notifications";
import UserCreate from "./pages/UserCreate";
import UserUpdate from "./pages/UserUpdate";
import Profile from "./pages/Profile";

function NotFound() {
  return (
    <div className="not-found">
      <h1>Page Not Found</h1>
      <Link to="/">Go Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sos" element={<SOS />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/appointments" element={<Appointments />} />

        <Route path="/caregiver" element={<Caregiver />} />
        <Route path="/location" element={<Location />} />
        <Route path="/notifications" element={<Notifications />} />

        <Route path="/user/create" element={<UserCreate />} />
        <Route path="/user/update" element={<UserUpdate />} />
        <Route path="/profile" element={<Profile />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
