import React from "react";

export const dataContext = React.createContext();

function DataProvider({ children }) {
  const username = "Test USer";
  return (
    <dataContext.Provider value={username}>{children}</dataContext.Provider>
  );
}

export default DataProvider;
