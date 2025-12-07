import { useState, useContext, createContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";

const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const [showLogin, setShowLogin] = useState(false);
  const [authUser, setAuthUser] = useState(null);

  // Fetch auth user on initial load
  useEffect(() => {
    fetchAuthUser();
  }, []);

  const fetchAuthUser = async () => {
    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/users/get-user-profile`,
        { withCredentials: true }
      );
      setAuthUser(data.user);
    } catch (error) {}
  };

  const fetchRegister = async (inputs) => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/users/register`,
        inputs,
        { withCredentials: true }
      );

      if (data.error) return toast.error(data.error);

      toast.success(data.message);
      setShowLogin(false);
      setAuthUser(data.newUser);
      await fetchAuthUser(); // this will now return null
    } catch (error) {
      toast.error("Error connecting to server");
      console.log("fetchRegister error:", error.message);
    }
  };

  const fetchLogin = async (inputs) => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/users/login`,
        inputs,
        { withCredentials: true }
      );

      if (data.error) return toast.error(data.error);

      toast.success(data.message);
      setShowLogin(false);
      setAuthUser(data.newUser);
      await fetchAuthUser(); // this will now return null
    } catch (error) {
      toast.error("Error connecting to server");
      console.log("fetchLogin error:", error.message);
    }
  };

  const fetchLogout = async () => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/users/logout`,
        {},
        { withCredentials: true }
      );

      await fetchAuthUser(); // this will now return null
      toast.success(data.message);
      setAuthUser(null);
    } catch (error) {
      toast.error("Error connecting to server");
      console.log("fetchLogout error:", error.message);
    }
  };

  const value = {
    authUser,
    setAuthUser,
    fetchRegister,
    fetchLogin,
    BACKEND_URL,
    showLogin,
    setShowLogin,
    fetchLogout,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUserContext = () => useContext(UserContext);
