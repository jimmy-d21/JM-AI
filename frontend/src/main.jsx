import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { UserContextProvider } from "./context/userContext.jsx";
import { SearchContextProvider } from "./context/searchContext.jsx";

createRoot(document.getElementById("root")).render(
  <UserContextProvider>
    <SearchContextProvider>
      <App />
    </SearchContextProvider>
  </UserContextProvider>
);
