import React, { createContext, useContext, useState, useEffect } from "react";

const ContactContext = createContext();

export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context)
    throw new Error("useContacts must be used within a ContactProvider");
  return context;
};

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // load sample contacts
    setContacts([
      {
        id: 1,
        name: "Akwaibom Supplier",
        phone: "+234800000001",
        notes: "Supplier in Akwaibom",
      },
      {
        id: 2,
        name: "Market Transporter",
        phone: "+234800000002",
        notes: "Transport services",
      },
    ]);
  }, []);

  const addContact = async (contact) => {
    setLoading(true);
    try {
      const newContact = { id: Date.now(), ...contact };
      setContacts((prev) => [newContact, ...prev]);
      return { success: true, contact: newContact };
    } catch (err) {
      setError(err.message || "Failed to add contact");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateContact = async (id, data) => {
    setLoading(true);
    try {
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...data } : c)),
      );
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to update contact");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (id) => {
    setLoading(true);
    try {
      setContacts((prev) => prev.filter((c) => c.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to delete contact");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const getContactById = (id) => contacts.find((c) => c.id === id);

  const clearError = () => setError(null);

  const value = {
    contacts,
    loading,
    error,
    addContact,
    updateContact,
    deleteContact,
    getContactById,
    clearError,
  };

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
};

export default ContactContext;
