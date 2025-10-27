import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export const SubmitTicket = () => {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Hostel");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setShowDialog(true);
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("subject", subject);
    formData.append("category", category);
    formData.append("description", description);
    if (file) formData.append("file", file);
    formData.append("user", user._id); // ✅ Must match backend (not userId)

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tickets`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log("📩 Ticket response:", data); // ✅ Helps debug any backend error

      if (res.ok && data.success) {
        alert("✅ Ticket submitted successfully!");
        setSubject("");
        setDescription("");
        setFile(null);
      } else {
        alert(`❌ ${data.error || data.message || "Error submitting ticket"}`);
      }
    } catch (error) {
      console.error("❌ Network or code error:", error);
      alert("❌ Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginRedirect = () => {
    setShowDialog(false);
    navigate("/login");
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-start bg-gray-100 py-12 px-4 relative">
      <div className="max-w-2xl w-full p-6 bg-gradient-to-r from-blue-800 via-blue-400 to-blue-800 rounded shadow-2xl shadow-black">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">
          Submit a Ticket
        </h2>

        <form
          className="space-y-4"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <div>
            <label className="block mb-1 text-white">Subject</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="Short summary of the issue"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-white">Category</label>
            <select
              className="w-full border p-2 rounded"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Hostel</option>
              <option>Fees</option>
              <option>Labs</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 text-white">Description</label>
            <textarea
              className="w-full border p-2 rounded"
              rows="4"
              placeholder="Describe your issue in detail"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          <div>
            <label className="block mb-1 text-white">
              Attach Screenshot (optional)
            </label>
            <input
              type="file"
              className="w-full"
              accept="image/*,.pdf,.doc,.docx"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white p-2 rounded hover:bg-blue-900"
          >
            {loading ? "Submitting..." : "Submit Ticket"}
          </button>
        </form>
      </div>

      {/* 🪟 Login modal */}
      <AnimatePresence>
        {showDialog && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg w-80 text-center"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <h3 className="text-lg font-semibold mb-4 text-red-600">
                ⚠️ Please login to submit a ticket.
              </h3>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={handleLoginRedirect}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Login
                </button>
                <button
                  onClick={() => setShowDialog(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
