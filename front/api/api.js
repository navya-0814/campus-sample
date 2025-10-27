const API_URL = import.meta.env.VITE_API_URL;

// ✅ Register
export const registerUser = async (data) => {
  const res = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// ✅ Login
export const loginUser = async (data) => {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// ✅ Submit Ticket
export const submitTicket = async (formData) => {
  const res = await fetch(`${API_URL}/api/tickets`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to submit ticket");
  return data;
};

// ✅ Get tickets for specific user
export const getUserTickets = async (userId) => {
  const res = await fetch(`${API_URL}/api/tickets/user/${userId}`);
  return res.json();
};

// ✅ Get all tickets (Admin)
export const getAllTickets = async () => {
  const res = await fetch(`${API_URL}/api/tickets`);
  return res.json();
};
