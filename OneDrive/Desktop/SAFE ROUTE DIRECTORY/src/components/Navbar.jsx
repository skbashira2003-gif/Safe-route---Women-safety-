import React from "react";
import { NavLink, Link } from "react-router-dom";

import {
  ShieldCheck,
  Home,
  LayoutDashboard,
  Plane,
  MapPin,
  ShieldAlert,
  Users,
  LogOut
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
  return (
    <header className="safe-navbar">

      {/* LOGO */}
      <Link to="/" className="safe-logo">
        <div className="logo-icon">
          <ShieldCheck size={25} />
        </div>

        <span>SafeRoute</span>
      </Link>

      {/* NAVIGATION */}
      <nav className="safe-nav-links">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Home />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <LayoutDashboard />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/myjourney"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Plane />
          <span>My Journey</span>
        </NavLink>

        <NavLink
          to="/destination"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <MapPin />
          <span>Destination</span>
        </NavLink>

        <NavLink
          to="/sourcehub"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <ShieldAlert />
          <span>SOS Hub</span>
        </NavLink>

        <NavLink
          to="/trustedcontacts"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Users />
          <span>Trusted Contacts</span>
        </NavLink>

      </nav>

      {/* LOGOUT */}
      <Link to="/login" className="logout-btn">
        <LogOut size={17} />
        <span>Logout</span>
      </Link>

    </header>
  );
}

export default Navbar;