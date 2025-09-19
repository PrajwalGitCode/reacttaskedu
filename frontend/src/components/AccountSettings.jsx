import React from "react";
import { Camera } from "lucide-react";

const AccountSettings = () => {
    const user = {
        name: "Marry Doe",
        email: "Marry@Gmail.Com",
        bio: "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam",
        profilePic: "https://randomuser.me/api/portraits/women/44.jpg",
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white w-full max-w-sm border border-gray-300 flex flex-col h-screen">
                <div className="bg-white px-4 py-3">
                    <h2 className="text-gray-700 font-medium">Account Settings</h2>
                </div>

                <div className="flex-1 bg-gray-100 p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-start gap-4">
                            <div className="relative">
                                <img
                                    src={user.profilePic}
                                    alt={user.name}
                                    className="w-16 h-16 rounded-full object-cover"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-purple-600 p-1 rounded-full cursor-pointer hover:bg-purple-700">
                                    <Camera size={16} className="text-white" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="font-medium text-gray-900 text-sm">{user.name}</h3>
                                <p className="text-xs text-gray-600">{user.email}</p>
                            </div>
                        </div>

                        <p className="text-xs font-semibold text-gray-700 mt-4 leading-relaxed">{user.bio}</p>
                        <div className="mt-6 -mx-6 border-t-2 border-dashed border-gray-400 pt-4 px-6"></div>
                    </div>
                    <div className="mt-6 -mx-6 border-t-2 border-dashed border-gray-400 mb-2"></div>
                </div>
            </div>
        </div>
    );
};

export default AccountSettings;
