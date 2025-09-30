export const AdminPanel = () => {
  const tickets = [
    { id: 1, subject: "Internet not working", category: "Hostel", status: "Pending" },
    { id: 2, subject: "Fees discrepancy", category: "Fees", status: "Resolved" },
    { id: 3, subject: "Broken lab PC", category: "Labs", status: "In Progress" },
  ];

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
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-gray-50">
              <td className="p-2 border">{ticket.id}</td>
              <td className="p-2 border">{ticket.subject}</td>
              <td className="p-2 border">{ticket.category}</td>
              <td className="p-2 border">{ticket.status}</td>
              <td className="p-2 border">
                <select className="border p-1 rounded">
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
