import React, { useState } from "react";
import {
  Menu,
  Plus,
  MessageSquare,
  LogOut,
  History,
  Clock,
  Zap,
} from "lucide-react";
import { useUserContext } from "../context/userContext";
import { useSearchContext } from "../context/searchContext";

const Sidebar = () => {
  const [extended, setExtended] = useState(true);
  const [loading, setLoading] = useState(false);
  const { authUser, fetchLogout } = useUserContext();
  const { onSent, newChat } = useSearchContext();

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetchLogout();
    } catch (error) {
      console.log(`Error in handleLogout : ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleClickSearch = async (prompt) => {
    await onSent(prompt, true);
  };

  return (
    <div
      className={`flex flex-col bg-gradient-to-b from-white to-gray-50 border-r border-gray-100 h-screen transition-all duration-500 ${
        extended ? "w-64" : "w-20"
      }`}
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setExtended((prev) => !prev)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
          {extended && (
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-semibold text-gray-700">
                Jay Marc AI
              </span>
            </div>
          )}
        </div>
      </div>

      {/* New Chat Button */}
      <div className="px-4 mb-8">
        <button
          onClick={newChat}
          className={`flex items-center justify-center gap-3 w-full py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 ${
            extended ? "px-4" : "px-3"
          }`}
        >
          <Plus className="w-5 h-5" />
          {extended && <span className="font-semibold">New Chat</span>}
        </button>
      </div>

      {/* Recent Searches */}
      {authUser?.recentSearch && extended && (
        <div className="flex-1 px-4 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4 px-2">
            <History className="w-4 h-4 text-gray-400" />
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Recent
            </h3>
          </div>
          <div className="space-y-2">
            {authUser.recentSearch.map((search, index) => (
              <button
                onClick={() => handleClickSearch(search)}
                key={index}
                className="group w-full flex items-center gap-3 p-3 hover:bg-blue-50 rounded-xl transition-all duration-200 text-left"
              >
                <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors duration-200">
                  <Clock className="w-4 h-4 text-gray-500 group-hover:text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 truncate">
                    {search.slice(0, 18)}...
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Logout Button */}
      {authUser && (
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            disabled={loading}
            className={`flex items-center justify-center gap-3 w-full p-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 ${
              extended ? "px-4" : "px-3"
            }`}
          >
            <LogOut className="w-5 h-5" />
            {extended && (
              <span className="font-medium">
                {loading ? "Logging out..." : "Logout"}
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
