import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  ShieldCheck,
  Users,
  Navigation,
  ArrowRight,
  PlusCircle,
  Phone,
  Clock,
  Plane,
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("saferoute_user") || "{}"
  );

  const journey = JSON.parse(
    localStorage.getItem("saferoute_journey") || "null"
  );

  const contacts = JSON.parse(
    localStorage.getItem("saferoute_contacts") || "[]"
  );

  return (
    <main className="dashboard-page">
      <section className="dashboard-heading">
        <div>
          <span className="dashboard-welcome">
            YOUR PERSONAL SAFETY SPACE
          </span>
          <h1>
            Welcome back,{" "}
            <span>{user.name || "Traveler"}!</span>
          </h1>
          <p>
            Your journey matters. Stay connected and travel safely.
          </p>
        </div>

        <div className="dashboard-shield">
          <ShieldCheck size={48} />
        </div>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon orange-icon">
            <Plane />
          </div>
          <div>
            <h3>My Journey</h3>
            <strong>{journey ? "1" : "0"}</strong>
            <p>Saved journeys</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon peach-icon">
            <Users />
          </div>
          <div>
            <h3>Trusted Contacts</h3>
            <strong>{contacts.length}</strong>
            <p>Safety contacts</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon plum-icon">
            <ShieldCheck />
          </div>
          <div>
            <h3>Safety Status</h3>
            <strong>Ready</strong>
            <p>Emergency access</p>
          </div>
        </div>
      </section>

      <section className="dashboard-content">
        <div className="dashboard-main-card">
          <div className="section-title">
            <div>
              <span>YOUR TRAVEL PLAN</span>
              <h2>My Recent Journey</h2>
            </div>
            <Plane size={30} />
          </div>

          {journey ? (
            <div className="journey-details">
              <div className="journey-location">
                <MapPin />
                <div>
                  <small>Starting Point</small>
                  <h3>{journey.from}</h3>
                </div>
              </div>

              <div className="journey-line"></div>

              <div className="journey-location">
                <Navigation />
                <div>
                  <small>Destination</small>
                  <h3>{journey.destination}</h3>
                </div>
              </div>

              <div className="journey-date">
                <Clock size={18} />
                {journey.date || "Date not selected"}
              </div>
            </div>
          ) : (
            <div className="empty-journey">
              <div className="empty-icon">
                <MapPin size={35} />
              </div>
              <h3>No journey planned yet</h3>
              <p>Create your first travel plan and stay prepared.</p>
              <Link to="/journey" className="dashboard-btn">
                Plan a Journey <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>

        <div className="dashboard-side-card">
          <div className="section-title">
            <div>
              <span>QUICK ACCESS</span>
              <h2>Safety Actions</h2>
            </div>
            <ShieldCheck size={30} />
          </div>

          <div className="quick-actions">
            <Link to="/journey" className="quick-action">
              <div className="quick-icon">
                <PlusCircle />
              </div>
              <span>Plan Journey</span>
              <ArrowRight />
            </Link>

            <Link to="/destination" className="quick-action">
              <div className="quick-icon">
                <Navigation />
              </div>
              <span>Explore Routes</span>
              <ArrowRight />
            </Link>

            <Link to="/contacts" className="quick-action">
              <div className="quick-icon">
                <Users />
              </div>
              <span>Trusted Contacts</span>
              <ArrowRight />
            </Link>

            <Link to="/sos" className="quick-action">
              <div className="quick-icon">
                <ShieldCheck />
              </div>
              <span>Emergency SOS</span>
              <ArrowRight />
            </Link>
          </div>

          <a href="tel:112" className="emergency-call-btn">
            <Phone size={20} />
            Call Emergency 112
          </a>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;