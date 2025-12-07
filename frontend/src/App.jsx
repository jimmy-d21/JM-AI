import React from "react";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import { useState } from "react";
import Login from "./components/Login";
import { Toaster } from "react-hot-toast";
import { useUserContext } from "./context/userContext";

const App = () => {
  const { showLogin } = useUserContext();
  return (
    <div className="min-h-screen flex">
      <Toaster />
      {showLogin && <Login />}
      <Sidebar />
      <MainContent />
    </div>
  );
};

export default App;
