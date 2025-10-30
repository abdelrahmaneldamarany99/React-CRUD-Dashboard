import React, { createContext, useContext, useState, ReactNode } from "react";
import { User } from "../types/User";

interface Filters {
  name: string;
  email: string;
  status: string;
  privilege: string;
  from?: string;
  to?: string;
}


interface AppContextType {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  currentUserPrivilege: "admin" | "editor" | "viewer";
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [filters, setFilters] = useState<Filters>({
    name: "",
    email: "",
    status: "",
    privilege: "",
    from: "",
    to: "",
  });
  const currentUserPrivilege: "admin" | "editor" | "viewer" = "admin"; // temp

  return (
    <AppContext.Provider
      value={{ users, setUsers, filters, setFilters, currentUserPrivilege }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
