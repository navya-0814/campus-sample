export const Home = () => {
  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center text-white bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/campus-bg.jpg')",
      }}
    >
    <div className="bg-black bg-opacity-60 p-8 rounded max-w-2xl text-center" >
      <h1 className="text-4xl font-bold mb-4">Campus Helpdesk Portal</h1>
      <p className="text-lg mb-6 text-center">Raise queries or complaints related to hostel, fees, labs, etc.</p>
      <div className="flex justify-center gap-4">
        <a href="/login" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Login</a>
        <a href="/register" className="bg-gray-300 px-6 py-2 rounded hover:bg-gray-400">Register</a>
      </div>
    </div>
    </div>
  );
};
