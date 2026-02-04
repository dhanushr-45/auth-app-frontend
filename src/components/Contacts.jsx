import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Contacts.css";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    notes: "",
  });

  const navigate = useNavigate();

  const fetchContacts = async () => {
    const res = await API.get("/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Phone must be 10 digits");
      return;
    }

    await API.post("/contacts", form);
    setForm({
      name: "",
      phone: "",
      email: "",
      company: "",
      notes: "",
    });
    setShowForm(false);
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await API.delete(`/contacts/${id}`);
    setSelected(null);
    fetchContacts();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="contacts-page">
      <div className="contacts-header">
        <h2>Contact Manager</h2>

        <div className="header-right">
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      <div className="contacts-actions">
        <button onClick={() => setShowForm(!showForm)}>+ Add Contact</button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={addContact}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Phone"
            value={form.phone}
            maxLength={10}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })
            }
            required
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
          <textarea
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <button>Add</button>
        </form>
      )}

      <div className="content">
        <div className="list">
          <div className="list-header">
            <span>Name</span>
            <span>Phone</span>
            <span>Action</span>
          </div>

          {filtered.map((c) => (
            <div className="list-item" key={c._id}>
              <span
                className="name-link"
                onClick={() => setSelected(c)}
              >
                {c.name}
              </span>
              <span>{c.phone}</span>
              <button onClick={() => deleteContact(c._id)}>Delete</button>
            </div>
          ))}
        </div>

        <div className="details">
          <h3>Details</h3>

          {selected ? (
            <>
              <p><strong>Name:</strong> {selected.name}</p>
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Email:</strong> {selected.email || "-"}</p>
              <p><strong>Company:</strong> {selected.company || "-"}</p>
              <p><strong>Notes:</strong> {selected.notes || "-"}</p>
            </>
          ) : (
            <p>Select a contact to view details</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contacts;
