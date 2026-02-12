import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [shoppingList, setShoppingList] = useState([]);
  const [pantry, setPantry] = useState([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <AppContext.Provider value={{
      user, setUser,
      shoppingList, setShoppingList,
      pantry, setPantry,
      notificationsEnabled, setNotificationsEnabled
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
