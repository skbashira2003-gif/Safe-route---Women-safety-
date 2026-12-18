import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

const Icon = ({ d, className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d={d} fillRule="evenodd" />
  </svg>
);

const icons = {
  user: "M12 3a4.500 4.500 0 110 9 4.500 4.500 0 010-9zM3 21c0-4 4-7 9-7s9 3 9 7z",
  mail: "M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm1 2v1.5l8 5 8-5V7l-8 5z",
  lock: "M7 10V7a5 5 0 0110 0v3h2v11H5V10zm2 0h6V7a3 3 0 00-6 0zm2 4v3h2v-3z",
  shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.500-2-8-6-8-11V5zm-1 6v5h2V8zm0 7v2h2v-2z",
  pin: "M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 4.500a2.5 2.5 0 110 5 2.5 2.5 0 010-5z",
  bell: "M12 3a6 6 0 00-6 6v5l-2 3h16l-2-3V9a6 6 0 00-6-6zm-2 16a2 2 0 004 0z",
  heart: "M12 21C5 15 3 12 3 8.500A4.500 4.500 0 0112 6a4.500 4.500 0 019 2.500C21 12 19 15 12 21z",
};

const features = [
  ["shield", "Real-Time Tracking"],
  ["pin", "Trusted Contacts"],
  ["bell", "Instant Alerts"],
  ["heart", "Women's Safety First"],
];

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    id: "",
    password: "",
    confirm: "",
  });

  const [visible, setVisible] = useState({
    password: false,
    confirm: false,
  });

  const [error, setError] = useState("");

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.id.trim() ||
      !form.password ||
      !form.confirm
    ) {
      setError("Please fill all fields");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    const user = {
      name: form.name.trim(),
      id: form.id.trim(),
      password: form.password,
    };

    localStorage.setItem(
      "safeRouteUser",
      JSON.stringify(user)
    );

    alert("Account created successfully!");
    navigate("/login");
  };

  const field = (name, icon, placeholder, isPassword = false) => (
    <label className="field" key={name}>
      <Icon d={icons[icon]} />

      <input
        name={name}
        type={
          isPassword
            ? visible[name]
              ? "text"
              : "password"
            : name === "id" && form.id.includes("@")
              ? "email"
              : "text"
        }
        value={form[name]}
        onChange={change}
        placeholder={placeholder}
        aria-label={placeholder}
        required
      />

      {isPassword && (
        <button
          type="button"
          className="eye"
          onClick={() =>
            setVisible({
              ...visible,
              [name]: !visible[name],
            })
          }
          aria-label={
            visible[name] ? "Hide password" : "Show password"
          }
        >
          <svg viewBox="0 0 24 24">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {!visible[name] && <path d="M4 3l16 18" />}
          </svg>
        </button>
      )}
    </label>
  );

  return (
    <div className="auth-page">
      <main className="auth reg">

        <svg
          className="auth-wave"
          viewBox="0 0 1080 735"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#fffdfd"
            d="M685 0H1080V735H515C440 650 380 570 380 480C380 340 572 240 572 90Z"
          />

          <path
            fill="#f9dce3"
            d="M545 0H685C625 30 602 80 600 150C595 280 408 340 408 480C408 590 465 675 540 735H515C440 650 380 570 380 480C380 340 572 240 572 90C572 55 562 25 545 0Z"
          />

          <g fill="#e9a8b7" opacity=".75">
            <path d="M540 735Q535 640 455 530Q445 600 540 735M520 675Q440 670 440 610Q500 615 520 675M495 630Q430 610 440 570Q490 580 495 630M530 690Q600 680 593 630Q540 635 530 690M515 640Q580 610 565 555Q515 580 515 640" />
          </g>
        </svg>

        <section className="hero">

          <header className="brand">
            <svg
              viewBox="0 0 100 116"
              className="logo"
              aria-hidden="true"
            >
              <path
                d="M50 3L96 19V60C96 86 76 102 50 113C24 102 4 86 4 60V19Z"
                fill="#fff3f1"
                stroke="#b32643"
                strokeWidth="7"
              />

              <path
                d="M22 90C30 70 25 30 50 27C68 27 70 42 66 50L71 60L65 62C65 73 58 74 53 72L55 86L70 96Q48 112 22 90Z"
                fill="#451b29"
              />

              <path
                d="M52 40Q66 42 66 50L71 60L65 62Q65 73 53 72Q45 62 52 40Z"
                fill="#e9967a"
              />

              <path
                d="M76 22a11 11 0 00-11 11c0 8 11 19 11 19s11-11 11-19a11 11 0 00-11-11zm0 7a4 4 0 110 8 4 4 0 010-8z"
                fill="#b32643"
                fillRule="evenodd"
              />
            </svg>

            <div>
              <div className="name">
                Safe<span>Route</span>
              </div>

              <div className="tag">
                Travel Safe • Live Confident
              </div>
            </div>
          </header>

          <h1>
            Stay Safe
            <br />
            Whenever,
            <br />
            Wherever...
          </h1>

          <svg
            className="swoosh"
            viewBox="0 0 240 18"
            aria-hidden="true"
          >
            <path
              d="M0 18Q110 -6 240 8Q110 4 0 18Z"
              fill="#b32643"
            />
          </svg>

          <ul>
            {features.map(([icon, text]) => (
              <li key={text}>
                <span>
                  <Icon d={icons[icon]} />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <p className="script">
            You are never alone... ♡
          </p>

        </section>

        <form className="card" onSubmit={submit}>
          <h2>Register</h2>

          <p className="sub">
            Create your SafeRoute account
          </p>

          {field("name", "user", "Full Name")}
          {field("id", "mail", "Email or Mobile Number")}
          {field("password", "lock", "Password", true)}
          {field("confirm", "lock", "Confirm Password", true)}

          <div className="show">
            <span role="alert">{error}</span>
          </div>

          <button type="submit" className="primary">
            Create Account →
          </button>

          <p className="signup">
            Already have an account?{" "}
            <Link to="/login" className="link">
              Login
            </Link>
          </p>
        </form>

      </main>
    </div>
  );
}