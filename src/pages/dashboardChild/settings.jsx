import React, { useState } from "react";
import './settings.css'
const Settings = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data disimpan:", form);
  };

  return (
    <div className="settings">
      <h1>Settings</h1>

      <form onSubmit={handleSubmit} className="card">
        <input
          type="text"
          name="name"
          placeholder="Nama"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password Baru"
          onChange={handleChange}
        />

        <button type="submit">Simpan</button>
      </form>
    </div>
  );
};

export default Settings;
