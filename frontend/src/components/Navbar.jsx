import React from "react";
import { useUserContext } from "../context/userContext";
import { Sparkles, User, LogIn } from "lucide-react";

const Navbar = () => {
  const { setShowLogin, authUser } = useUserContext();

  return (
    <div className="w-full py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-md">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Jay Marc AI
            </h1>
            <p className="text-xs text-gray-400">Intelligent Assistant</p>
          </div>
        </div>

        {/* User Section */}
        {authUser?.username ? (
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm text-gray-600">Welcome back</p>
              <p className="font-semibold text-gray-800">
                {authUser.username[0].toUpperCase() +
                  authUser.username.slice(1)}
              </p>
            </div>
            <div className="relative group">
              <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md cursor-pointer group-hover:scale-105 transition-transform duration-200">
                <span className="text-white font-bold text-lg">
                  {authUser.username.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowLogin(true)}
            className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <LogIn className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
            <span>Get Started</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
