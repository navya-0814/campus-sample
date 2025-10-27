import { useState } from "react";
import { registerUser } from "../api/api";

export const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(form);
    if (res.user) {
      alert("Registered successfully!");
      window.location.href = "/login";
    } else {
      alert(res.error || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow bg-gradient-to-br from-blue-700 via-blue-400 to-blue-900">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block mb-1">Name</label>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Full name"
          />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Enter email"
          />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Create password"
          />
        </div>
        <button type="submit" className="w-full bg-slate-900 text-white p-2 rounded hover:bg-blue-800">
          Register
        </button>
      </form>
    </div>
  );
};
