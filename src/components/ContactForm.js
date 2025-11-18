import React, { useState, useEffect } from "react";
import { FaSave, FaTimes } from "react-icons/fa";

export default function ContactForm({ addContact, editContact, contactToEdit, clearEdit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (contactToEdit) {
      setName(contactToEdit.name);
      setEmail(contactToEdit.email);
    }
  }, [contactToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (contactToEdit) {
      editContact({ ...contactToEdit, name, email });
    } else {
      addContact({ id: Date.now(), name, email });
    }
    setName("");
    setEmail("");
    clearEdit();
  };

  return (
    <div className="card shadow-lg rounded-4 mb-4">
      <div className="card-body">
        <h3 className="card-title mb-4 text-primary">
          {contactToEdit ? "Edit Contact" : "Add Contact"}
        </h3>

        <form onSubmit={handleSubmit}>
          {/* Name input with floating label */}
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="contactName"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label htmlFor="contactName">Name</label>
          </div>

          {/* Email input with floating label */}
          <div className="form-floating mb-4">
            <input
              type="email"
              className="form-control"
              id="contactEmail"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="contactEmail">Email</label>
          </div>

          {/* Buttons */}
          <button type="submit" className={`btn ${contactToEdit ? "btn-warning" : "btn-primary"} me-2`}>
            <FaSave className="me-1" />
            {contactToEdit ? "Update Contact" : "Add Contact"}
          </button>
          {contactToEdit && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={clearEdit}
            >
              <FaTimes className="me-1" />
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
