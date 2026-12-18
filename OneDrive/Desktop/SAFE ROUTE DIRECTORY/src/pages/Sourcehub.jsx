import React from "react";
import {
  AlertTriangle,
  ShieldCheck,
  Phone,
  Ambulance,
  Flame,
  Users,
  MapPin,
  MessageCircle,
  Heart,
  ArrowUpRight,
  Siren,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Sourcehub.css";

const emergencyServices = [
  {
    title: "Emergency Helpline",
    description: "National emergency response service",
    number: "112",
    icon: ShieldCheck,
    color: "orange",
  },
  {
    title: "Police",
    description: "Contact police for emergency assistance",
    number: "100",
    icon: Siren,
    color: "purple",
  },
  {
    title: "Ambulance",
    description: "Medical emergency assistance",
    number: "108",
    icon: Ambulance,
    color: "green",
  },
  {
    title: "Fire Services",
    description: "Fire and rescue emergency services",
    number: "101",
    icon: Flame,
    color: "red",
  },
];

function SOSHub() {
  const handleCall = (number) => {
    window.location.href = `tel:${number}`;
  };

  const shareHelp = () => {
    const message =
      "I need help. Please contact me immediately. This is an emergency.";
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="sos-page">
      <div className="sos-container">

        <section className="sos-header">
          <div className="sos-badge">
            <AlertTriangle size={16} />
            Emergency Support
          </div>

          <h1>Are You in an Emergency?</h1>

          <p>
            If you are in immediate danger, contact emergency services
            directly. Your safety comes first.
          </p>

          <button
            className="sos-main-call"
            onClick={() => handleCall("112")}
          >
            <Phone size={19} />
            Call Emergency 112
          </button>
        </section>

        <section className="sos-services-section">
          <div className="sos-section-heading">
            <div>
              <h2>Emergency Helplines</h2>
              <p>Choose the service you need.</p>
            </div>
            <ShieldCheck size={30} />
          </div>

          <div className="sos-services-grid">
            {emergencyServices.map((service) => {
              const Icon = service.icon;

              return (
                <div className="sos-service-card" key={service.number}>
                  <div className={`sos-service-icon ${service.color}`}>
                    <Icon size={27} />
                  </div>

                  <div className="sos-service-info">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <div className="sos-service-number">
                      Call {service.number}
                    </div>
                  </div>

                  <button
                    className="sos-call-btn"
                    onClick={() => handleCall(service.number)}
                  >
                    <Phone size={16} />
                    Call Now
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="sos-actions-section">
          <div className="sos-section-heading">
            <div>
              <h2>Quick Safety Actions</h2>
              <p>Get help and stay connected.</p>
            </div>
            <Heart size={29} />
          </div>

          <div className="sos-actions-grid">
            <Link to="/contacts" className="sos-action-card">
              <div className="sos-action-icon">
                <Users size={25} />
              </div>
              <div>
                <h3>Trusted Contacts</h3>
                <p>View your saved emergency contacts.</p>
              </div>
              <ArrowUpRight size={19} />
            </Link>

            <Link to="/journey" className="sos-action-card">
              <div className="sos-action-icon">
                <MapPin size={25} />
              </div>
              <div>
                <h3>My Journey</h3>
                <p>View or plan your travel journey.</p>
              </div>
              <ArrowUpRight size={19} />
            </Link>

            <button
              className="sos-action-card"
              onClick={shareHelp}
            >
              <div className="sos-action-icon">
                <MessageCircle size={25} />
              </div>
              <div>
                <h3>Share Help Message</h3>
                <p>Open WhatsApp with an emergency message.</p>
              </div>
              <ArrowUpRight size={19} />
            </button>
          </div>
        </section>

        <section className="sos-safety-box">
          <div className="sos-safety-icon">
            <Heart size={25} />
          </div>
          <div>
            <h3>Your Safety Matters</h3>
            <p>
              Move to a safe, public place if possible. Contact emergency
              services and inform someone you trust.
            </p>
          </div>
        </section>

        <p className="sos-disclaimer">
          Note: Call buttons open your phone dialer. WhatsApp sharing opens
          a pre-filled message; it does not send automatically.
        </p>

      </div>
    </div>
  );
}

export default SOSHub;