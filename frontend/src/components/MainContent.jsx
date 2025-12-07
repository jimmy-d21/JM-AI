import React from "react";
import Navbar from "./Navbar";
import { VscSend } from "react-icons/vsc";
import { cards } from "../assets/assets";
import { useUserContext } from "../context/userContext";
import { useSearchContext } from "../context/searchContext";
import { RiAiGenerate } from "react-icons/ri";
import { Sparkles, Bot, Zap, Lightbulb, Code, Palette } from "lucide-react";

const MainContent = () => {
  const {
    inputs,
    setInputs,
    onSent,
    resultData,
    showResult,
    recentPrompt,
    loading,
  } = useSearchContext();
  const { authUser } = useUserContext();

  const handleSearch = () => {
    if (inputs.trim() !== "") onSent();
  };

  const handleEnterKey = (e) => {
    if (e.key === "Enter" && inputs.trim() !== "") {
      onSent();
    }
  };

  return (
    <div className="min-h-screen flex-1 flex flex-col relative bg-gradient-to-br from-gray-50 to-white">
      <Navbar authUser={authUser} />

      {!showResult && (
        <div className="flex flex-col gap-12 max-w-6xl w-full min-h-[70vh] mx-auto pt-16 px-6">
          <div className="flex flex-col gap-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Jay Marc AI
              </h1>
            </div>

            {authUser?.username ? (
              <p className="text-4xl font-bold text-gray-800">
                Welcome back,{" "}
                <span className="text-blue-600">
                  {authUser.username[0].toUpperCase() +
                    authUser.username.slice(1)}
                </span>
                !
              </p>
            ) : (
              <p className="text-4xl font-bold text-gray-800">
                Welcome to <span className="text-blue-600">Jay Marc AI</span>
              </p>
            )}
            <p className="text-xl text-gray-500 mt-2">
              Your intelligent assistant powered by advanced AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
              <div
                onClick={() => onSent(card.prompt)}
                key={index}
                className="group relative p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mb-4">
                    {index === 0 && <Zap className="w-6 h-6 text-blue-600" />}
                    {index === 1 && (
                      <Lightbulb className="w-6 h-6 text-yellow-600" />
                    )}
                    {index === 2 && <Code className="w-6 h-6 text-green-600" />}
                    {index === 3 && (
                      <Palette className="w-6 h-6 text-purple-600" />
                    )}
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">
                    {card.prompt}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Try asking me anything. I'm here to help you create, learn, and
              grow.
            </p>
          </div>
        </div>
      )}

      {showResult && (
        <div className="max-w-4xl w-full max-h-[80vh] h-full mx-auto pt-20 px-6 overflow-y-auto">
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              {authUser?.username ? (
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-lg">
                      {authUser.username.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl flex items-center justify-center shadow-md">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                </div>
              )}
              <div className="flex-1">
                <span className="text-gray-800 font-medium bg-gray-50 px-4 py-2 rounded-xl inline-block">
                  {recentPrompt}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <RiAiGenerate className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex-1">
                {loading ? (
                  <div className="space-y-3">
                    <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full animate-pulse"></div>
                    <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full animate-pulse w-5/6"></div>
                    <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full animate-pulse w-4/6"></div>
                  </div>
                ) : (
                  <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                    <div
                      className="prose prose-lg max-w-none text-gray-700"
                      dangerouslySetInnerHTML={{ __html: resultData }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Input Bar */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-6">
        <div className="relative">
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg animate-bounce">
              ✨ Jay Marc AI Assistant
            </div>
          </div>

          <div className="w-full flex items-center bg-white border border-gray-200 rounded-2xl shadow-xl p-1">
            <input
              onKeyDown={handleEnterKey}
              onChange={(e) => setInputs(e.target.value)}
              value={inputs}
              type="text"
              placeholder="Ask me anything..."
              className="flex-1 outline-none text-gray-800 bg-transparent px-6 py-4 placeholder-gray-400"
            />
            <button
              onClick={handleSearch}
              className="ml-2 p-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <VscSend className="w-6 h-6" />
            </button>
          </div>

          <div className="flex justify-center gap-4 mt-4">
            <span className="text-xs text-gray-400">Press Enter to send</span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-400">
              Shift + Enter for new line
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
