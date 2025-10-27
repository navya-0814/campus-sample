import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load user on mount + update when login/logout happens
  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    loadUser(); // run on mount

    // listen for storage updates (like login/logout)
    window.addEventListener("storage", loadUser);

    // optional: custom event dispatch for same-tab updates
    window.addEventListener("userChanged", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("userChanged", loadUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // trigger navbar update immediately
    window.dispatchEvent(new Event("userChanged"));

    navigate("/login");
  };

  return (
    <nav className="bg-blue-700 text-white p-5 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl bg-gradient-to-r from-blue-950 to-blue-900 bg-clip-text text-transparent font-bold"
        >
          Campus Helpdesk
        </Link>

        <div className="space-x-4 flex items-center">
          <Link to="/" className="hover:underline font-bold">Home</Link>
          <Link to="/submit-ticket" className="hover:underline font-bold">SubmitTicket</Link>
          <Link to="/dashboard" className="hover:underline font-bold">Dashboard</Link>
          <Link to="/admin" className="hover:underline font-bold">Admin</Link>

          {user ? (
            <div className="flex items-center space-x-3">
              <Link to="/profile" className="flex items-center space-x-2">
                <FaUserCircle className="text-2xl" />
                <span className="font-semibold">{user.name.split(" ")[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="hover:underline px-2 py-1 bg-blue-950 text-white font-bold rounded-lg shadow-lg border border-x-amber-400"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hover:underline px-2 py-1 bg-blue-950 text-white font-bold rounded-lg shadow-lg border border-x-amber-400"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
