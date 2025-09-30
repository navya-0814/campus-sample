export const Register = () => {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
      <form className="space-y-4">
        <div>
          <label className="block mb-1">Name</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Full name" />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" className="w-full border p-2 rounded" placeholder="Enter email" />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input type="password" className="w-full border p-2 rounded" placeholder="Create password" />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Register</button>
      </form>
    </div>
  );
};
