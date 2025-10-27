import { useEffect, useState } from "react";
import { getUserTickets } from "../api/api";

export const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    console.error("Error parsing user from localStorage:", e);
  }

  useEffect(() => {
    if (!user?._id) return;

    const fetchTickets = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await getUserTickets(user._id);
        console.log("🎟 User Tickets Response:", res);

        if (res?.success && Array.isArray(res.tickets)) {
          setTickets(res.tickets);
        } else if (Array.isArray(res)) {
          setTickets(res);
        } else {
          setTickets([]);
          setError("No tickets found or invalid response from server.");
        }
      } catch (err) {
        console.error("❌ Error fetching tickets:", err);
        setError("Failed to load tickets. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [user?._id]);

  if (!user)
    return (
      <p className="text-center mt-10 text-lg text-red-600">
        ⚠️ Please login to view your tickets.
      </p>
    );

  if (loading)
    return (
      <p className="text-center mt-10 text-lg text-gray-600 animate-pulse">
        Loading your tickets...
      </p>
    );

  return (
    <div className="max-w-5xl mx-auto mt-24 p-6 bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-white">
        My Tickets
      </h2>

      {error && (
        <p className="text-center text-red-200 mb-4 bg-red-600/30 p-2 rounded">
          {error}
        </p>
      )}

      <table className="w-full table-auto border-collapse bg-white rounded-lg overflow-hidden shadow">
        <thead>
          <tr className="bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 text-left text-white">
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Subject</th>
            <th className="p-3 border">Category</th>
            <th className="p-3 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-6 text-gray-600">
                No tickets found.
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr key={ticket._id} className="hover:bg-gray-100">
                <td className="p-3 border text-sm text-gray-700">{ticket._id}</td>
                <td className="p-3 border text-gray-800">{ticket.subject}</td>
                <td className="p-3 border text-gray-700">{ticket.category}</td>
                <td className="p-3 border">
                  <span
                    className={`px-3 py-1 rounded text-white ${
                      ticket.status === "Resolved"
                        ? "bg-green-600"
                        : ticket.status === "In Progress"
                        ? "bg-yellow-500"
                        : "bg-red-600"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
