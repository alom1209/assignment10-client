// LoadingContext.jsx
import React, { createContext, useState, useContext } from "react";
import Loader from "../components/Loader";


const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  return (
    <LoadingContext.Provider value={{ loading, setLoading }}>
      {children}
      {loading && <Loader fullScreen={true} />}
    </LoadingContext.Provider>
  );
};

// Custom hook to use loader easily
export const useLoading = () => useContext(LoadingContext);
