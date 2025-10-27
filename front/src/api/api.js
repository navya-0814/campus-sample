
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

// Register
export const registerUser = async (data) => {
  try {
    const res = await axios.post(`${API_URL}/auth/register`, data);
    return res.data;
  } catch (err) {
    console.error("❌ Register error:", err.response?.data || err.message);
    return { error: err.response?.data?.error || "Registration failed" };
  }
};

// Login
export const loginUser = async (data) => {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// Forgot Password
export const forgotPassword = async (email) => {
  const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  return res.json();
};

// Reset Password
export const resetPassword = async (token, password) => {
  const res = await fetch(`${API_URL}/api/auth/reset-password/${token}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  return res.json();
};

// Submit Ticket
export const submitTicket = async (formData) => {
  const res = await fetch(`${API_URL}/tickets`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to submit ticket");
  return data;
};

// Get Tickets for a user
export const getUserTickets = async (userId) => {
  const res = await fetch(`${API_URL}/tickets/user/${userId}`);
  return res.json();
};

// Get all tickets (Admin)
export const getAllTickets = async () => {
  const res = await fetch(`${API_URL}/tickets`);
  return res.json();
};
