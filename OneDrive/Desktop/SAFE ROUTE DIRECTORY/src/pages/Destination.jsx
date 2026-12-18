import React, { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import {
  MapPin,
  Navigation,
  Search,
  LocateFixed,
  ShieldCheck,
  Share2,
  Radio,
  Clock,
  Play,
  Square,
  CheckCircle,
  AlertTriangle,
  Plus,
} from "lucide-react";

import "leaflet/dist/leaflet.css";
import "./Destination.css";

const DEFAULT_CENTER = [17.385, 78.4867];

const currentIcon = L.divIcon({
  className: "current-location-marker",
  html: '<div class="gps-marker"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const destinationIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapUpdater({ position, destination }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView(position, 16);
    } else if (destination) {
      map.setView(destination, 13);
    }
  }, [position, destination, map]);

  return null;
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(secs).padStart(2, "0"),
  ].join(":");
}

function Destination() {
  const [searchParams] = useSearchParams();

  const [currentPosition, setCurrentPosition] = useState(null);
  const [destination, setDestination] = useState(null);
  const [destinationName, setDestinationName] = useState(
    searchParams.get("to") || ""
  );

  const [route, setRoute] = useState([]);
  const [travelTrail, setTravelTrail] = useState([]);
  const [tracking, setTracking] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [locationStatus, setLocationStatus] = useState(
    "Detecting your location..."
  );

  // Journey timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [timerExpired, setTimerExpired] = useState(false);
  const [journeyCompleted, setJourneyCompleted] = useState(false);

  const watchId = useRef(null);
  const trailRef = useRef([]);
  const timerInterval = useRef(null);
  const endTimeRef = useRef(null);

  // Load saved journey duration
  useEffect(() => {
    const savedJourney = JSON.parse(
      localStorage.getItem("saferoute_journey") || "null"
    );

    if (savedJourney?.estimatedDurationSeconds) {
      const estimated = savedJourney.estimatedDurationSeconds;

      // Estimated driving time + 20% buffer + 10 minutes
      const safetyTime = Math.ceil(estimated * 1.2) + 600;

      setRemainingTime(safetyTime);
    }
  }, []);

  // Automatically detect current location
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("Location is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = [
          position.coords.latitude,
          position.coords.longitude,
        ];

        setCurrentPosition(coords);
        setLocationStatus("Your current location detected.");

        trailRef.current = [coords];
        setTravelTrail([coords]);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords[0]}&lon=${coords[1]}`
          );

          const data = await response.json();

          const savedJourney = JSON.parse(
            localStorage.getItem("saferoute_journey") || "null"
          );

          if (savedJourney && !savedJourney.from) {
            savedJourney.from = data.display_name || "Current Location";
            localStorage.setItem(
              "saferoute_journey",
              JSON.stringify(savedJourney)
            );
          }
        } catch (error) {
          console.log("Location address unavailable.");
        }
      },
      (error) => {
        setLocationStatus(
          "Allow location permission to detect your current location."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!timerRunning) return;

    timerInterval.current = setInterval(() => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000)
      );

      setRemainingTime(secondsLeft);

      if (secondsLeft <= 0) {
        clearInterval(timerInterval.current);
        setTimerRunning(false);
        setTimerExpired(true);
      }
    }, 1000);

    return () => clearInterval(timerInterval.current);
  }, [timerRunning]);

  // Start journey timer
  const startJourneyTimer = () => {
    if (remainingTime <= 0) {
      setMessage("No journey estimate found. Please create your journey again.");
      return;
    }

    endTimeRef.current = Date.now() + remainingTime * 1000;

    setTimerExpired(false);
    setJourneyCompleted(false);
    setTimerRunning(true);
    setMessage("Your safety timer has started.");
  };

  // Extend timer by 15 minutes
  const extendTimer = () => {
    const extraTime = 15 * 60;

    if (timerRunning) {
      endTimeRef.current += extraTime * 1000;

      setRemainingTime((previous) => previous + extraTime);
    } else {
      setRemainingTime((previous) => previous + extraTime);
    }

    setTimerExpired(false);
    setMessage("Journey timer extended by 15 minutes.");
  };

  // Reached safely
  const reachedSafely = () => {
    clearInterval(timerInterval.current);

    setTimerRunning(false);
    setTimerExpired(false);
    setJourneyCompleted(true);

    const savedJourney = JSON.parse(
      localStorage.getItem("saferoute_journey") || "null"
    );

    if (savedJourney) {
      savedJourney.active = false;
      savedJourney.completed = true;
      savedJourney.completedAt = new Date().toISOString();

      localStorage.setItem(
        "saferoute_journey",
        JSON.stringify(savedJourney)
      );
    }

    setMessage("Journey completed. Glad you reached safely!");
  };

  // Find destination coordinates
  const findDestination = async () => {
    if (!destinationName.trim()) {
      setMessage("Please enter your destination.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          destinationName
        )}&limit=1`
      );

      const data = await response.json();

      if (!data.length) {
        setMessage("Destination not found. Try another location.");
        setLoading(false);
        return;
      }

      const coords = [
        Number(data[0].lat),
        Number(data[0].lon),
      ];

      setDestination(coords);
      await getRoute(coords);
    } catch (error) {
      setMessage("Unable to find destination. Please try again.");
    }

    setLoading(false);
  };

  // Get driving route
  const getRoute = async (destinationCoords) => {
    if (!currentPosition) {
      setMessage("Current location is not available yet.");
      return;
    }

    try {
      const url =
        `https://router.project-osrm.org/route/v1/driving/` +
        `${currentPosition[1]},${currentPosition[0]};` +
        `${destinationCoords[1]},${destinationCoords[0]}` +
        `?overview=full&geometries=geojson`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.routes?.length) {
        const selectedRoute = data.routes[0];

        const routeCoordinates =
          selectedRoute.geometry.coordinates.map((point) => [
            point[1],
            point[0],
          ]);

        setRoute(routeCoordinates);

        const distanceKm = (
          selectedRoute.distance / 1000
        ).toFixed(1);

        const durationMinutes = Math.ceil(
          selectedRoute.duration / 60
        );

        setMessage(
          `Route found: ${distanceKm} km | Approximately ${durationMinutes} minutes.`
        );
      } else {
        setMessage("No driving route found.");
      }
    } catch (error) {
      setMessage("Unable to calculate route.");
    }
  };

  // Start live GPS tracking
  const startTracking = () => {
    if (!navigator.geolocation) {
      setMessage("GPS is not supported.");
      return;
    }

    if (watchId.current !== null) return;

    setTracking(true);
    setLocationStatus("Live location tracking started.");

    watchId.current = navigator.geolocation.watchPosition(
      (position) => {
        const coords = [
          position.coords.latitude,
          position.coords.longitude,
        ];

        setCurrentPosition(coords);

        trailRef.current = [...trailRef.current, coords];
        setTravelTrail([...trailRef.current]);
      },
      () => {
        setMessage("Unable to update GPS location.");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 15000,
      }
    );
  };

  // Stop GPS tracking
  const stopTracking = () => {
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }

    setTracking(false);
    setLocationStatus("Live tracking stopped.");
  };

  // Share current location
  const shareLocation = async () => {
    if (!currentPosition) {
      setMessage("Current location is not available.");
      return;
    }

    const mapUrl =
      `https://www.google.com/maps?q=${currentPosition[0]},${currentPosition[1]}`;

    const shareText =
      `My current location: ${mapUrl}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "My SafeRoute Location",
          text: shareText,
          url: mapUrl,
        });
      } else {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(shareText)}`,
          "_blank"
        );
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setMessage("Unable to share location.");
      }
    }
  };

  // Center map on current location
  const goToMyLocation = () => {
    if (currentPosition) {
      setLocationStatus("Showing your current location.");
    } else {
      setMessage("Current location is not available.");
    }
  };

  // Clean up tracking and timer
  useEffect(() => {
    return () => {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current);
      }

      clearInterval(timerInterval.current);
    };
  }, []);

  return (
    <div className="destination-page">
      <div className="destination-header">
        <h1>Destination & Live Tracking</h1>
        <p>Travel confidently. Your journey safety matters.</p>
      </div>

      <div className="destination-container">
        <div className="destination-sidebar">

          {/* Destination search */}
          <div className="destination-card">
            <h2>
              <MapPin size={21} /> Plan Your Route
            </h2>

            <label>Destination</label>

            <div className="destination-input">
              <MapPin size={19} />

              <input
                type="text"
                value={destinationName}
                onChange={(e) => setDestinationName(e.target.value)}
                placeholder="Enter destination"
              />
            </div>

            <button
              className="find-route-btn"
              onClick={findDestination}
              disabled={loading}
            >
              <Search size={18} />
              {loading ? "Finding..." : "Find Route"}
            </button>

            <div className="location-status">
              <LocateFixed size={18} />
              <span>{locationStatus}</span>
            </div>

            <button
              className="share-location-btn"
              onClick={goToMyLocation}
            >
              <Navigation size={18} />
              My Current Location
            </button>
          </div>

          {/* Live tracking */}
          <div className="destination-card tracking-card">
            <h2>
              <Radio size={21} /> Live GPS Tracking
            </h2>

            <p>
              Track your current location while your journey is active.
            </p>

            {!tracking ? (
              <button
                className="tracking-start-btn"
                onClick={startTracking}
              >
                <Play size={18} />
                Start Live Tracking
              </button>
            ) : (
              <button
                className="tracking-stop-btn"
                onClick={stopTracking}
              >
                <Square size={18} />
                Stop Tracking
              </button>
            )}

            {tracking && (
              <div className="tracking-indicator">
                <span></span> GPS Tracking Active
              </div>
            )}

            <button
              className="share-location-btn"
              onClick={shareLocation}
            >
              <Share2 size={18} />
              Share My Location
            </button>
          </div>

          {/* Journey safety timer */}
          <div className="destination-card journey-timer-card">
            <h2>
              <ShieldCheck size={21} /> Journey Safety Timer
            </h2>

            {journeyCompleted ? (
              <div className="timer-completed">
                <CheckCircle size={34} />
                <h3>Reached Safely!</h3>
                <p>Your journey has been marked as completed.</p>
              </div>
            ) : timerExpired ? (
              <div className="timer-expired">
                <AlertTriangle size={32} />
                <h3>Journey Timer Expired!</h3>
                <p>
                  Please check your safety and confirm your status.
                </p>

                <button
                  className="tracking-start-btn"
                  onClick={extendTimer}
                >
                  <Plus size={18} /> Add 15 Minutes
                </button>

                <button
                  className="safe-arrival-btn"
                  onClick={reachedSafely}
                >
                  <CheckCircle size={18} /> I Reached Safely
                </button>
              </div>
            ) : (
              <>
                <div className="timer-display">
                  <Clock size={23} />
                  <strong>{formatTime(remainingTime)}</strong>
                </div>

                <p>
                  Estimated travel time includes a 20% buffer and
                  an additional 10 minutes.
                </p>

                {!timerRunning ? (
                  <button
                    className="tracking-start-btn"
                    onClick={startJourneyTimer}
                    disabled={remainingTime <= 0}
                  >
                    <Play size={18} />
                    Start Journey Timer
                  </button>
                ) : (
                  <>
                    <div className="tracking-indicator">
                      <span></span> Safety Timer Running
                    </div>

                    <button
                      className="safe-arrival-btn"
                      onClick={reachedSafely}
                    >
                      <CheckCircle size={18} />
                      I Reached Safely
                    </button>

                    <button
                      className="tracking-start-btn"
                      onClick={extendTimer}
                    >
                      <Plus size={18} />
                      Extend by 15 Minutes
                    </button>
                  </>
                )}
              </>
            )}
          </div>

          {message && (
            <div className="destination-error">
              {message}
            </div>
          )}

          <div className="travel-safety-note">
            <ShieldCheck size={22} />
            <div>
              <strong>Travel Safety Reminder</strong>
              <p>
                Share your location with trusted contacts and confirm
                your safe arrival.
              </p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="destination-map-section">
          <div className="map-heading">
            <h2>Live Journey Map</h2>
            <span>
              {tracking ? "Tracking Active" : "Tracking Inactive"}
            </span>
          </div>

          <MapContainer
            center={DEFAULT_CENTER}
            zoom={13}
            className="leaflet-map"
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapUpdater
              position={currentPosition}
              destination={destination}
            />

            {currentPosition && (
              <Marker
                position={currentPosition}
                icon={currentIcon}
              >
                <Popup>Your Current Location</Popup>
              </Marker>
            )}

            {destination && (
              <Marker
                position={destination}
                icon={destinationIcon}
              >
                <Popup>Your Destination</Popup>
              </Marker>
            )}

            {route.length > 0 && (
              <Polyline
                positions={route}
                pathOptions={{
                  color: "#d94713",
                  weight: 5,
                }}
              />
            )}

            {travelTrail.length > 1 && (
              <Polyline
                positions={travelTrail}
                pathOptions={{
                  color: "#2674c8",
                  weight: 4,
                  dashArray: "8 8",
                }}
              />
            )}
          </MapContainer>

          <div className="map-legend">
            <span className="legend-current">Current Location</span>
            <span className="legend-route">Planned Route</span>
            <span className="legend-trail">Travelled Path</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Destination;