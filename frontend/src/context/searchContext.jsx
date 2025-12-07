import { useState, useContext, createContext } from "react";
import getTheGeminiResponse from "../config/geminiAPI";
import axios from "axios";
import { useUserContext } from "./userContext";

const SearchContext = createContext();

export const SearchContextProvider = ({ children }) => {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const { setAuthUser, authUser } = useUserContext();

  const [loading, setLoading] = useState(false);
  const [inputs, setInputs] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState("");

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setResultData("");
    setInputs("");
  };

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  const onSent = async (prompt, inSideBar) => {
    const activePrompt = prompt ?? inputs; // ✅ use prompt if provided, else inputs
    if (!activePrompt.trim()) return;

    setLoading(true);
    setShowResult(true);
    setResultData("");
    setInputs("");
    setRecentPrompt(activePrompt);

    try {
      // Get AI response
      const responseData = await getTheGeminiResponse(activePrompt);

      // Save recent search if user is logged in
      if (!inSideBar) {
        if (authUser?.username) {
          const { data } = await axios.post(
            `${BACKEND_URL}/api/search`,
            { prompt: activePrompt },
            { withCredentials: true }
          );
          setAuthUser((prev) => ({
            ...prev,
            recentSearch: data.recentSearch,
          }));
        }
      }
      let responseArray = responseData.split("**");
      let newResponse = "";
      for (let i = 0; i < responseArray.length; i++) {
        if (i === 0 || i % 2 !== 1) {
          newResponse += responseArray[i];
        } else {
          newResponse += `<b>${responseArray[i]}</b>`;
        }
      }
      let responseResult = newResponse.split("*").join("</br>");
      let newResponseArray = responseResult.split(" ");
      for (let i = 0; i < newResponseArray.length; i++) {
        const nextWord = newResponseArray[i];
        delayPara(i, nextWord + " ");
      }
    } catch (error) {
      console.log("Search error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    inputs,
    setInputs,
    onSent,
    resultData,
    showResult,
    setShowResult,
    loading,
    recentPrompt,
    setRecentPrompt,
    newChat,
  };

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
};

export const useSearchContext = () => useContext(SearchContext);
