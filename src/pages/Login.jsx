export const Login = () => {
  return (
    <div 
    className="max-w-md mx-auto mt-14 p-6 rounded shadow-2xl shadow-black bg-gradient-to-r from-blue-600 to-blue-400"
    e={{
        backgroundImage: "url('/images/campus-bg.jpg')",
      }}
    >
      <h2 className="text-2xl font-bold mb-4 bg-bl text-center">Login</h2>
      <form className="space-y-4">
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" className="w-full border p-2 rounded" placeholder="Enter email" />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input type="password" className="w-full border p-2 rounded" placeholder="Enter password" />
        </div>
        <button type="submit" className="w-full bg-blue-950 text-white p-2 rounded hover:bg-blue-300">Login</button>
      </form>
    </div>
  );
};
