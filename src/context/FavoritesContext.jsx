"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const STORAGE_KEY = "xyz-music:favorites";

export function favoritesReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return { ids: action.ids, hydrated: true };
    case "TOGGLE": {
      const exists = state.ids.includes(action.id);
      return {
        ...state,
        ids: exists
          ? state.ids.filter((id) => id !== action.id)
          : [...state.ids, action.id],
      };
    }
    default:
      return state;
  }
}

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [state, dispatch] = useReducer(favoritesReducer, {
    ids: [],
    hydrated: false,
  });

  // Read localStorage after mount (avoids server/client hydration mismatch)
  useEffect(() => {
    let ids = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(parsed)) ids = parsed;
    } catch {
      // corrupted or blocked storage: start empty
    }
    dispatch({ type: "HYDRATE", ids });
  }, []);

  // Persist only after hydration, otherwise we'd overwrite saved data with []
  useEffect(() => {
    if (!state.hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ids));
    } catch {
      // storage full/blocked: app still works in-memory
    }
  }, [state.ids, state.hydrated]);

  const toggleFavorite = useCallback(
    (id) => dispatch({ type: "TOGGLE", id }),
    []
  );

  const value = useMemo(
    () => ({
      ids: state.ids,
      count: state.ids.length,
      hydrated: state.hydrated,
      isFavorite: (id) => state.ids.includes(id),
      toggleFavorite,
    }),
    [state.ids, state.hydrated, toggleFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx)
    throw new Error("useFavorites must be used inside <FavoritesProvider>");
  return ctx;
}
