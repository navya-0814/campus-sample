import React from "react";

export const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return (
      <div className="text-center mt-20 text-lg text-gray-700">
        Please login to view your profile.
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-14 p-6 rounded shadow-2xl shadow-black bg-gradient-to-r from-blue-600 to-blue-400">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 text-center">My Profile</h2>
      <img
        src={`https://ui-avatars.com/api/?name=${user.name}&background=0D8ABC&color=fff`}
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />
      <div className="text-left space-y-3">
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold">Role:</span>{" "}
          {user.role ? user.role : "User"}
        </p>
      </div>
      <button 
        onClick={() => {
          localStorage.removeItem("user");
          window.location.href = "/login";
        }}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-center w-full font-bold"
      >
        Logout
      </button>
    </div>
  );
};
