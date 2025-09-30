export const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white p-5 shadow-white">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="text-2xl bg-gradient-to-r from-blue-950 to-blue-900 bg-clip-text text-transparent font-bold">Campus Helpdesk</a>
        <div className="space-x-4">
          <a href="/" className="hover:underline font-bold">Home</a>
          <a href="/submit-ticket" className="hover:underline font-bold">SubmitTicket</a>
          <a href="/dashboard" className="hover:underline font-bold">Dashboard</a>
          <a href="/admin" className="hover:underline font-bold">Admin</a>
          <a href="/login" className="hover:underline px-2 py-1 bg-blend-color text-white font-bold rounded-lg shadow-lg border border-x-amber-400">Login</a>
        </div>
      </div>
    </nav>
  );
};
