import React, { useState } from "react";
import {
  Users,
  UserPlus,
  Phone,
  MessageCircle,
  MessageSquare,
  Trash2,
  Edit,
  MapPin,
  ShieldCheck,
  Save,
  X,
} from "lucide-react";
import "./Trustedcontacts.css";

function TrustedContacts() {
  const [contacts, setContacts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("TrustedContacts")) || [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");
  const [editId, setEditId] = useState(null);

  const saveContacts = (updated) => {
    setContacts(updated);
    localStorage.setItem("TrustedContacts", JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert("Please enter name and phone number");
      return;
    }

    if (!/^\+?[0-9\s-]{10,15}$/.test(phone.trim())) {
      alert("Please enter a valid phone number");
      return;
    }

    if (editId !== null) {
      const updated = contacts.map((contact) =>
        contact.id === editId
          ? { ...contact, name, phone, relation }
          : contact
      );
      saveContacts(updated);
      setEditId(null);
    } else {
      const newContact = {
        id: Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        relation: relation.trim(),
      };
      saveContacts([...contacts, newContact]);
    }

    setName("");
    setPhone("");
    setRelation("");
  };

  const handleEdit = (contact) => {
    setName(contact.name);
    setPhone(contact.phone);
    setRelation(contact.relation || "");
    setEditId(contact.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      saveContacts(contacts.filter((contact) => contact.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setName("");
    setPhone("");
    setRelation("");
  };

  const cleanNumber = (number) => number.replace(/\D/g, "");

  return (
    <div className="trusted-page">
      <div className="trusted-header">
        <div className="trusted-title">
          <Users size={30} />
          <div>
            <h1>Trusted Contacts</h1>
            <p>Your safety circle is always close to you.</p>
          </div>
        </div>
        <span className="trusted-badge">
          <ShieldCheck size={17} />
          Safety Network
        </span>
      </div>

      <div className="trusted-content">
        <div className="trusted-form-card">
          <h2>
            <UserPlus size={22} />
            {editId !== null ? "Update Contact" : "Add Trusted Contact"}
          </h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter contact name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <label>Relationship</label>
            <input
              type="text"
              placeholder="Example: Father, Mother, Friend"
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
            />

            <div className="trusted-form-actions">
              <button type="submit" className="trusted-add-btn">
                {editId !== null ? <Save size={18} /> : <UserPlus size={18} />}
                {editId !== null ? "Update Contact" : "Add Contact"}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="trusted-cancel-btn"
                  onClick={cancelEdit}
                >
                  <X size={18} />
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="trusted-list-card">
          <div className="trusted-list-heading">
            <div>
              <h2>My Safety Circle</h2>
              <p>{contacts.length} trusted contact(s) added</p>
            </div>
            <Users size={26} />
          </div>

          {contacts.length === 0 ? (
            <div className="trusted-empty">
              <Users size={48} />
              <h3>No Trusted Contacts Yet</h3>
              <p>Add your family or friends to your safety circle.</p>
            </div>
          ) : (
            <div className="trusted-contact-list">
              {contacts.map((contact) => (
                <div className="trusted-contact" key={contact.id}>
                  <div className="trusted-avatar">
                    {contact.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="trusted-contact-info">
                    <h3>{contact.name}</h3>
                    <p>{contact.relation || "Trusted Contact"}</p>
                    <span>{contact.phone}</span>
                  </div>

                  <div className="trusted-contact-actions">
                    <a
                      href={`tel:${contact.phone}`}
                      className="trusted-action call"
                      title="Call"
                    >
                      <Phone size={17} />
                    </a>

                    <a
                      href={`https://wa.me/${cleanNumber(contact.phone)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="trusted-action whatsapp"
                      title="WhatsApp"
                    >
                      <MessageCircle size={17} />
                    </a>

                    <a
                      href={`sms:${contact.phone}`}
                      className="trusted-action sms"
                      title="SMS"
                    >
                      <MessageSquare size={17} />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleEdit(contact)}
                      className="trusted-action edit"
                      title="Edit"
                    >
                      <Edit size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(contact.id)}
                      className="trusted-action delete"
                      title="Delete"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="trusted-safety-note">
        <ShieldCheck size={23} />
        <div>
          <h3>Stay Connected, Stay Safe</h3>
          <p>
            Keep your trusted contacts updated. In an emergency, you can
            quickly reach them using the contact actions above.
          </p>
        </div>
        <MapPin size={25} />
      </div>
    </div>
  );
}

export default TrustedContacts;