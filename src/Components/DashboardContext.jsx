
import { createContext, useContext, useState } from "react";

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [openAddShop, setOpenAddShop] = useState(null);
  const [globalSearch, setGlobalSearch] = useState("");
  const [lowStockProducts, setLowStockProducts] = useState([]);

  const value = {
    openAddShop,
    setOpenAddShop,
    globalSearch,
    setGlobalSearch,
    lowStockProducts,
    setLowStockProducts,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboardContext() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboardContext must be used inside DashboardProvider"
    );
  }

  return context;
}
