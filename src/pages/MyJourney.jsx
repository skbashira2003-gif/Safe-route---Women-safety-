import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Navigation,
  CalendarDays,
  Clock3,
  FileText,
  LocateFixed,
  ShieldCheck,
  Timer,
} from "lucide-react";

import "./MyJourney.css";

function MyJourney() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    from: "",
    destination: "",
    date: "",
    time: "",
    notes: "",
  });

  const [locationLoading, setLocationLoading] = useState(false);
  const [planning, setPlanning] = useState(false);
  const [error, setError] = useState("");
  const [estimate, setEstimate] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setEstimate(null);
  };

  // Detect current location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError("Your browser does not support location detection.");
      return;
    }

    setLocationLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );

          if (!response.ok) throw new Error("Location lookup failed");

          const data = await response.json();

          setForm((previous) => ({
            ...previous,
            from: data.display_name || `${latitude}, ${longitude}`,
          }));
        } catch {
          setForm((previous) => ({
            ...previous,
            from: `${latitude}, ${longitude}`,
          }));
        } finally {
          setLocationLoading(false);
        }
      },
      () => {
        setError("Unable to detect location. Please allow location access.");
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
      }
    );
  };

  // Find coordinates using OpenStreetMap
  const getCoordinates = async (place) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(place)}`
    );

    if (!response.ok) {
      throw new Error("Unable to find the location.");
    }

    const data = await response.json();

    if (!data.length) {
      throw new Error(`Location not found: ${place}`);
    }

    return {
      latitude: Number(data[0].lat),
      longitude: Number(data[0].lon),
    };
  };

  // Estimate driving duration using OSRM
  const getJourneyEstimate = async () => {
    const start = await getCoordinates(form.from);
    
    // Small delay between public geocoding requests
    await new Promise((resolve) => setTimeout(resolve, 1100));

    const end = await getCoordinates(form.destination);

    const response = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${start.longitude},${start.latitude};${end.longitude},${end.latitude}?overview=false`
    );

    if (!response.ok) {
      throw new Error("Unable to calculate route duration.");
    }

    const data = await response.json();

    if (!data.routes || !data.routes.length) {
      throw new Error("No driving route found.");
    }

    return {
      durationSeconds: Math.ceil(data.routes[0].duration),
      distanceMeters: Math.round(data.routes[0].distance),
      start,
      end,
    };
  };

  const formatDuration = (seconds) => {
    const totalMinutes = Math.ceil(seconds / 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours === 0) return `${minutes} minutes`;
    if (minutes === 0) return `${hours} hours`;

    return `${hours} hours ${minutes} minutes`;
  };

  // Save journey details
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEstimate(null);

    if (!form.from.trim() || !form.destination.trim()) {
      setError("Please enter both starting point and destination.");
      return;
    }

    setPlanning(true);

    let routeEstimate = null;

    try {
      routeEstimate = await getJourneyEstimate();
      setEstimate(routeEstimate);
    } catch (err) {
      setError(
        `${err.message} Your journey can still be saved, but the safety timer estimate will not be available.`
      );
    }

    const journey = {
      ...form,
      active: false,
      estimatedDurationSeconds: routeEstimate?.durationSeconds || null,
      estimatedDistanceMeters: routeEstimate?.distanceMeters || null,
      routeStart: routeEstimate?.start || null,
      routeEnd: routeEstimate?.end || null,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "saferoute_journey",
      JSON.stringify(journey)
    );

    setPlanning(false);

    navigate(
      `/destination?from=${encodeURIComponent(
        form.from
      )}&to=${encodeURIComponent(form.destination)}`
    );
  };

  return (
    <div className="myjourney-page">
      <div className="myjourney-header">
        <h1>Plan Your Journey</h1>
        <p>
          Plan your trip and travel with confidence.
          Your safety matters to us.
        </p>
      </div>

      <div className="myjourney-container">
        <form
          className="journey-form-card"
          onSubmit={handleSubmit}
        >
          <h2>Journey Details</h2>

          <div className="journey-form-group">
            <label>Starting Point</label>

            <div className="journey-input-wrapper">
              <MapPin size={19} />

              <input
                type="text"
                name="from"
                placeholder="Enter your starting location"
                value={form.from}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={detectLocation}
                title="Detect my current location"
                disabled={locationLoading}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#d94713",
                  cursor: "pointer",
                  padding: "5px",
                }}
              >
                <LocateFixed size={19} />
              </button>
            </div>
          </div>

          <div className="journey-form-group">
            <label>Destination</label>

            <div className="journey-input-wrapper">
              <Navigation size={19} />

              <input
                type="text"
                name="destination"
                placeholder="Enter your destination"
                value={form.destination}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="journey-date-row">
            <div className="journey-form-group">
              <label>Journey Date</label>

              <div className="journey-input-wrapper">
                <CalendarDays size={19} />

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="journey-form-group">
              <label>Journey Time</label>

              <div className="journey-input-wrapper">
                <Clock3 size={19} />

                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="journey-form-group">
            <label>Additional Notes</label>

            <div className="journey-input-wrapper">
              <FileText size={19} />

              <textarea
                name="notes"
                placeholder="Enter any additional journey details..."
                value={form.notes}
                onChange={handleChange}
                rows="3"
              />
            </div>
          </div>

          {estimate && (
            <div className="journey-estimate">
              <Timer size={21} />
              <div>
                <strong>Estimated Travel Time</strong>
                <p>{formatDuration(estimate.durationSeconds)}</p>
                <small>
                  Approx. {(estimate.distanceMeters / 1000).toFixed(1)} km
                  {" "}by road
                </small>
              </div>
            </div>
          )}

          {error && (
            <p style={{ color: "#c62828", fontSize: "14px" }}>
              {error}
            </p>
          )}

          {locationLoading && (
            <p style={{ color: "#8b6253", fontSize: "13px" }}>
              Detecting your current location...
            </p>
          )}

          {planning && (
            <p style={{ color: "#8b6253", fontSize: "13px" }}>
              Calculating your route and travel time...
            </p>
          )}

          <button
            type="submit"
            className="journey-submit-btn"
            disabled={planning || locationLoading}
          >
            {planning ? "Calculating Route..." : "Plan My Journey"}
          </button>
        </form>

        <div className="journey-safety-card">
          <ShieldCheck size={30} color="#d94713" />

          <h3>Travel Safely</h3>

          <p>
            Keep your trusted contacts informed about your journey.
          </p>

          <p><strong>1.</strong> Add your trusted contacts.</p>
          <p><strong>2.</strong> Share your journey details.</p>
          <p><strong>3.</strong> Keep your phone charged.</p>

          <p>
            Emergency Help:
            <a href="tel:112"> Call 112</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default MyJourney;