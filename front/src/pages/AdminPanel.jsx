import { useEffect, useState } from "react";
import { getAllTickets } from "../api/api";

export const AdminPanel = () => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      const res = await getAllTickets();
      setTickets(res.tickets || []);
    };
    fetchTickets();
  }, []);

  const handleStatusChange = async (ticketId, newStatus) => {
    // Call backend to update ticket status
    await fetch(`${import.meta.env.VITE_API_URL}/tickets/${ticketId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ status: newStatus }),
    });
    // Update locally
    setTickets(tickets.map(t => t._id === ticketId ? { ...t, status: newStatus } : t));
  };

  return (
    <div className="max-w-5xl mx-auto mt-24 p-6 bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 rounded shadow-2xl shadow-black">
      <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel - All Tickets</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Subject</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-4">No tickets found.</td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr key={ticket._id} className="hover:bg-gray-50">
                <td className="p-2 border">{ticket._id}</td>
                <td className="p-2 border">{ticket.subject}</td>
                <td className="p-2 border">{ticket.category}</td>
                <td className="p-2 border">{ticket.status}</td>
                <td className="p-2 border">
                  <select
                    value={ticket.status}
                    onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
                    className="border p-1 rounded"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
