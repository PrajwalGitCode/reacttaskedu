import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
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
                <h2 className="text-3xl font-bold text-gray-900 mb-3 mt-6">
                    SignIn to your <br /> PopX Account
                </h2>
                <p className="text-gray-500 font-semibold text-md mb-6 mr-20">
                    lorem ipsum dolor sit amet, consectetur adipiscing elit,
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <fieldset className="border border-gray-300 rounded-md px-2 py-1 relative">
                        <legend className="px-1 text-xs text-purple-600 flex items-center font-bold">
                            Full Name <span className="text-red-500">*</span>
                        </legend>
                        <input
                            type="text"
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
                            placeholder="Enter your Phone number"
                            className="w-full font-semibold border-none focus:ring-0 focus:outline-none text-sm placeholder-xs mb-2 ml-1 leading-tight"
                        />
                    </fieldset>
                    <button
                        type="submit"
                        className="w-full bg-gray-300 text-white py-2 rounded-md font-semibold cursor-pointer hover:bg-purple-700 text-sm"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
