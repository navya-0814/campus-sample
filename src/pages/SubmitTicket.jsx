export const SubmitTicket = () => {
  return (
    <div className="min-h-[80vh] flex justify-center items-start bg-gray-100 py-12 px-4">
      <div className="max-w-2xl w-full p-6 bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 rounded shadow-2xl shadow-black">
        <h2 className="text-2xl font-bold mb-4 text-center">Submit a Ticket</h2>
        <form className="space-y-4" encType="multipart/form-data">
          <div>
            <label className="block mb-1">Subject</label>
            <input type="text" className="w-full border p-2 rounded" placeholder="Short summary of the issue" />
          </div>
          <div>
            <label className="block mb-1">Category</label>
            <select className="w-full border p-2 rounded">
              <option>Hostel</option>
              <option>Fees</option>
              <option>Labs</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">Description</label>
            <textarea className="w-full border p-2 rounded" rows="4" placeholder="Describe your issue in detail"></textarea>
          </div>
          <div>
            <label className="block mb-1">Attach Screenshot (optional)</label>
            <input type="file" className="w-full" accept="image/*,.pdf,.doc,.docx" />
          </div>
          <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700">
            Submit Ticket
          </button>
        </form>
      </div>
    </div>
  );
};
