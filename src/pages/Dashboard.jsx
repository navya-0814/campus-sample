export const Dashboard = () => {
  const tickets = [
    { id: 1, subject: "Internet not working", status: "Pending", category: "Hostel" },
    { id: 2, subject: "Lab PC issue", status: "In Progress", category: "Labs" },
    { id: 3, subject: "Fees not updated", status: "Resolved", category: "Fees" },
  ];

  return (
    <div className="max-w-4xl mx-auto mt-28 p-6 bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 rounded shadow-2xl shadow-slate-900">
      <h2 className="text-2xl font-bold mb-6 text-center">My Tickets</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 text-left">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Subject</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-gray-50">
              <td className="p-2 border">{ticket.id}</td>
              <td className="p-2 border">{ticket.subject}</td>
              <td className="p-2 border">{ticket.category}</td>
              <td className="p-2 border">
                <span className={`px-3 py-1 rounded text-white ${
                  ticket.status === "Resolved" ? "bg-green-500" :
                  ticket.status === "In Progress" ? "bg-yellow-500" :
                  "bg-red-500"
                }`}>
                  {ticket.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
