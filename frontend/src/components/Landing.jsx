import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-gray-100 w-full max-w-sm p-5 border border-gray-400 flex flex-col justify-end h-screen">
        
        <div className="pb-6">
          <h2 className="text-2xl font-bold text-gray-900 py-3">
            Welcome to PopX
          </h2>
          <p className="text-gray-500 mb-6 mr-20">
            lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <button
            onClick={() => navigate("/signup")}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg mb-3"
          >
            Create Account
          </button>
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-purple-200 hover:bg-purple-300 text-purple-700 font-semibold py-3 rounded-lg"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
