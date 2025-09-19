import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "no",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    navigate("/account-settings");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="bg-gray-100 w-full max-w-sm p-5 border border-gray-400 flex flex-col h-screen">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-6">
          Create your <br /> PopX Account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1">
          <div className="flex-1 space-y-2 overflow-auto pr-1">
            <fieldset className="border border-gray-300 rounded-md px-2 py-1 relative">
              <legend className="px-1 text-xs text-purple-600 flex items-center font-bold">
                Full Name <span className="text-red-500">*</span>
              </legend>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your Full Name"
                className="w-full font-semibold border-none focus:ring-0 focus:outline-none text-sm placeholder-xs mb-2 ml-1 leading-tight"
              />
            </fieldset>

            <fieldset className="border border-gray-300 rounded-md px-2 py-1 relative">
              <legend className="px-1 text-xs text-purple-600 flex items-center font-bold">
                Phone Number <span className="text-red-500">*</span>
              </legend>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your Phone number"
                className="w-full font-semibold border-none focus:ring-0 focus:outline-none text-sm placeholder-xs mb-2 ml-1 leading-tight"
              />
            </fieldset>

            <fieldset className="border border-gray-300 rounded-md px-2 py-1 relative">
              <legend className="px-1 text-xs text-purple-600 flex items-center font-bold">
                Email Address <span className="text-red-500">*</span>
              </legend>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your Email"
                className="w-full font-semibold border-none focus:ring-0 focus:outline-none text-sm placeholder-xs mb-2 ml-1 leading-tight"
              />
            </fieldset>

            <fieldset className="border border-gray-300 rounded-md px-2 py-1 relative">
              <legend className="px-1 text-xs text-purple-600 flex items-center font-bold">
                Password <span className="text-red-500">*</span>
              </legend>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your Password"
                className="w-full font-semibold border-none focus:ring-0 focus:outline-none text-sm placeholder-xs mb-2 ml-1 leading-tight"
              />
            </fieldset>

            <fieldset className="border border-gray-300 rounded-md px-2 py-1 relative">
              <legend className="px-1 text-xs text-purple-600 flex items-center font-bold">
                Company Name <span className="text-red-500">*</span>
              </legend>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter your Company Name"
                className="w-full font-semibold border-none focus:ring-0 focus:outline-none text-sm placeholder-xs mb-2 ml-1 leading-tight"
              />
            </fieldset>

            <div className="mt-1">
              <p className="text-xs text-black mb-1 font-semibold">
                Are you an Agency? <span className="text-red-500">*</span>
              </p>
              <div className="flex items-center gap-4 text-sm">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isAgency"
                    value="yes"
                    checked={formData.isAgency === "yes"}
                    onChange={handleChange}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-1">Yes</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isAgency"
                    value="no"
                    checked={formData.isAgency === "no"}
                    onChange={handleChange}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-1">No</span>
                </label>
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-md font-semibold cursor-pointer hover:bg-purple-700 text-sm mt-3"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
