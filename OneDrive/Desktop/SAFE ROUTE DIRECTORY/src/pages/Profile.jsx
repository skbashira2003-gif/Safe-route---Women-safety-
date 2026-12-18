import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Edit3,
  Save,
  X,
  LogOut,
  CalendarDays,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./profile.css";

function Profile() {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("saferoute_user")) || {
        name: "",
        email: "",
        phone: "",
      };
    } catch {
      return {
        name: "",
        email: "",
        phone: "",
      };
    }
  });

  const [form, setForm] = useState(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      alert("Name and email are required.");
      return;
    }

    const updatedProfile = {
      ...profile,
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    localStorage.setItem(
      "saferoute_user",
      JSON.stringify(updatedProfile)
    );

    setProfile(updatedProfile);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setForm(profile);
    setIsEditing(false);
  };

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to logout?");

    if (confirmed) {
      localStorage.removeItem("saferoute_user");
      navigate("/login");
    }
  };

  const displayName = profile.name || "SafeRoute User";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-header">
        <span className="profile-tag">
          <ShieldCheck size={16} />
          Account Settings
        </span>

        <h1>My Profile</h1>

        <p>Manage your personal information and account details.</p>
      </div>

      <div className="profile-container">
        <section className="profile-card">
          <div className="profile-cover"></div>

          <div className="profile-avatar">
            {initial}
          </div>

          <div className="profile-user-info">
            <h2>{displayName}</h2>
            <p>{profile.email || "Add your email address"}</p>

            <span className="profile-member-badge">
              <ShieldCheck size={14} />
              SafeRoute Member
            </span>
          </div>

          <div className="profile-divider"></div>

          {!isEditing ? (
            <div className="profile-details">
              <h3>Personal Information</h3>

              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <User size={19} />
                </div>

                <div>
                  <span>Full Name</span>
                  <strong>{profile.name || "Not provided"}</strong>
                </div>
              </div>

              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <Mail size={19} />
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{profile.email || "Not provided"}</strong>
                </div>
              </div>

              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <Phone size={19} />
                </div>

                <div>
                  <span>Phone Number</span>
                  <strong>{profile.phone || "Not provided"}</strong>
                </div>
              </div>

              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <CalendarDays size={19} />
                </div>

                <div>
                  <span>Account Status</span>
                  <strong>Active</strong>
                </div>
              </div>

              <button
                type="button"
                className="profile-edit-btn"
                onClick={() => setIsEditing(true)}
              >
                <Edit3 size={17} />
                Edit Profile
              </button>
            </div>
          ) : (
            <form className="profile-edit-form" onSubmit={handleSave}>
              <h3>Edit Personal Information</h3>

              <div className="profile-input-group">
                <label htmlFor="profile-name">Full Name</label>
                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  value={form.name || ""}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="profile-input-group">
                <label htmlFor="profile-email">Email Address</label>
                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  value={form.email || ""}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="profile-input-group">
                <label htmlFor="profile-phone">Phone Number</label>
                <input
                  id="profile-phone"
                  type="tel"
                  name="phone"
                  value={form.phone || ""}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="profile-form-actions">
                <button type="submit" className="profile-save-btn">
                  <Save size={17} />
                  Save Changes
                </button>

                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                >
                  <X size={17} />
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>

        <section className="profile-security-card">
          <div className="profile-security-icon">
            <ShieldCheck size={25} />
          </div>

          <h3>Your Safety Matters</h3>

          <p>
            Keep your contact information updated so your SafeRoute
            account details stay current.
          </p>

          <button
            type="button"
            className="profile-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Logout
          </button>
        </section>
      </div>
    </div>
  );
}

export default Profile;