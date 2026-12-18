import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
  Heart,
  Globe,
  Users,
  Navigation,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand-section">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">
                <ShieldCheck size={26} />
              </span>
              <span>SafeRoute</span>
            </Link>

            <p className="footer-description">
              Travel freely. Stay safe.
              Plan your journeys with confidence
              and stay connected with your loved ones.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.google.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Website"
              >
                <Globe size={19} />
              </a>

              <a
                href="mailto:contact@saferoute.com"
                aria-label="Email"
              >
                <Mail size={19} />
              </a>

              <a
                href="tel:112"
                aria-label="Emergency"
              >
                <Phone size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-section">
            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/journey">My Journey</Link>
            <Link to="/destination">Destinations</Link>
          </div>

          {/* Safety */}
          <div className="footer-links-section">
            <h3>Safety</h3>

            <Link to="/contacts">Trusted Contacts</Link>
            <Link to="/sos">SOS Hub</Link>
            <Link to="/profile">My Profile</Link>
            <Link to="/login">Login</Link>
          </div>

          {/* Contact */}
          <div className="footer-contact-section">
            <h3>Contact & Support</h3>

            <p>
              <MapPin size={18} />
              <span>India</span>
            </p>

            <p>
              <Mail size={18} />
              <span>Contact us by email</span>
            </p>

            <p>
              <Phone size={18} />
              <span>Emergency: 112</span>
            </p>

            <p>
              <Navigation size={18} />
              <span>Travel with confidence</span>
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} SafeRoute.
            All rights reserved.
          </p>

          <p className="footer-made-with">
            Made with
            <Heart size={15} fill="currentColor" />
            for safer journeys
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;