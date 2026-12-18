import React from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Users,
  MapPin,
  Bell,
  ArrowRight,
} from "lucide-react";

import "./Home.css";
import heroImage from "../assets/hero-illustarte.png";

function Home() {
  return (
    <div className="safe-home">

      {/* HERO SECTION */}
      <section className="safe-hero">

        {/* LEFT CONTENT */}
        <div className="safe-left">

          <div className="safe-tag">
            <ShieldCheck size={20} />
            <span>Your Safety, Our Priority</span>
          </div>

          <h1>
            Travel Freely.
            <br />
            <span>Stay Safe.</span>
          </h1>

          <p>
            Your journey matters. Travel with confidence
            knowing that your safety is always our priority.
            Stay connected, stay protected, and explore
            the world without fear.
          </p>

          {/* BUTTONS */}
          <div className="safe-buttons">

            <Link to="/myjourney" className="plan-btn">
              Plan a Journey
              <ArrowRight size={18} />
            </Link>

            <Link to="/login" className="get-btn">
              Get Started
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

        {/* RIGHT ILLUSTRATION */}
        <div className="safe-right">
          <img
            src={heroImage}
            alt="SafeRoute Travel Safety Illustration"
            className="safe-hero-image"
          />
        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="safe-features">

        <div className="safe-feature">
          <ShieldCheck size={36} />
          <span>
            Real-Time
            <br />
            Safety
          </span>
        </div>

        <div className="feature-divider"></div>

        <div className="safe-feature">
          <Users size={36} />
          <span>
            Trusted
            <br />
            Contacts
          </span>
        </div>

        <div className="feature-divider"></div>

        <div className="safe-feature">
          <MapPin size={36} />
          <span>Live Location</span>
        </div>

        <div className="feature-divider"></div>

        <div className="safe-feature">
          <Bell size={36} />
          <span>Instant Alerts</span>
        </div>

      </section>

    </div>
  );
}

export default Home;