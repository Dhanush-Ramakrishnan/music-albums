"use client";

import { createContext, useContext, useMemo, useReducer } from "react";

export const initialFilters = { query: "", genre: "all", sort: "rank" };

export function filtersReducer(state, action) {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.value };
    case "SET_GENRE":
      return { ...state, genre: action.value };
    case "SET_SORT":
      return { ...state, sort: action.value };
    case "RESET":
      return initialFilters;
    default:
      return state;
  }
}

const FiltersContext = createContext(null);

export function FiltersProvider({ children }) {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const value = useMemo(() => ({ filters, dispatch }), [filters]);
  return (
    <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
  );
}

export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error("useFilters must be used inside <FiltersProvider>");
  return ctx;
}
