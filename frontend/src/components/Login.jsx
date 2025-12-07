import React, { useState } from "react";
import { useUserContext } from "../context/userContext";
import { Mail, Lock, User, Sparkles, X } from "lucide-react";

const Login = () => {
  const { fetchRegister, fetchLogin, setShowLogin } = useUserContext();

  const [state, setState] = useState("Login"); // Login | Sign Up
  const [loading, setLoading] = useState(false);

  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (state === "Sign Up") {
        await fetchRegister(inputs);
      } else {
        await fetchLogin(inputs);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md">
        <button
          onClick={() => setShowLogin(false)}
          className="absolute -top-12 right-0 text-white hover:text-gray-300"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="p-2 bg-white/20 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">JM AI</h1>
            </div>
            <p className="text-center text-blue-100">
              {state === "Login"
                ? "Welcome back to your AI workspace"
                : "Join the future of AI assistance"}
            </p>
          </div>

          {/* Form */}
          <div className="p-8">
            <div className="space-y-6">
              {state === "Sign Up" && (
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="username"
                    onChange={handleInput}
                    value={inputs.username}
                    placeholder="Username"
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  onChange={handleInput}
                  value={inputs.email}
                  placeholder="Email address"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  onChange={handleInput}
                  value={inputs.password}
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    {state === "Login"
                      ? "Signing in..."
                      : "Creating account..."}
                  </span>
                ) : (
                  state
                )}
              </button>
            </div>

            <div className="mt-8 text-center">
              {state === "Login" ? (
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <button
                    onClick={() => setState("Sign Up")}
                    className="text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Sign Up
                  </button>
                </p>
              ) : (
                <p className="text-gray-600">
                  Already have an account?{" "}
                  <button
                    onClick={() => setState("Login")}
                    className="text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Login
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
