import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [loggedIn, setLoggedIn] = useState(() => {
    return localStorage.getItem("loggedIn") === "true";
  });
  const [contacts, setContacts] = useState([]);
  const [contactToEdit, setContactToEdit] = useState(null);

  useEffect(() => {
    const savedContacts = JSON.parse(localStorage.getItem("contacts")) || [];
    setContacts(savedContacts);
  }, []);

  const saveContacts = (newContacts) => {
    setContacts(newContacts);
    localStorage.setItem("contacts", JSON.stringify(newContacts));
  };

  const addContact = (contact) => saveContacts([...contacts, contact]);
  const deleteContact = (id) => saveContacts(contacts.filter((c) => c.id !== id));
  const editContact = (updated) =>
    saveContacts(contacts.map((c) => (c.id === updated.id ? updated : c)));
  const startEdit = (contact) => setContactToEdit(contact);
  const clearEdit = () => setContactToEdit(null);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  const styles = {
    container: {
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    },
    logoutButton: {
      float: "right", // moves it to the right
      padding: "10px 20px",
      backgroundColor: "#ff4d4f",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold",
      marginBottom: "20px",
    },
  };

  return (
    <div style={styles.container}>
      {loggedIn ? (
        <>
         <button style={styles.logoutButton} onClick={handleLogout}>
  Logout ⬅️
</button>


          <ContactForm
            addContact={addContact}
            editContact={editContact}
            contactToEdit={contactToEdit}
            clearEdit={clearEdit}
          />

          <ContactList
            contacts={contacts}
            deleteContact={deleteContact}
            startEdit={startEdit}
          />
        </>
      ) : (
        <Login onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
