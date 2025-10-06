import { createContext, useContext, useEffect, useReducer } from "react";

const BASE_URL = "http://localhost:8000";

const CitiesContext = createContext();

const initialState = { isLoading: false, cities: [], error: "" };

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };
    case "cities/loaded":
      return { ...state, isLoading: false, cities: action.payload };
    case "cities/failed":
      return { ...state, isLoading: false, error: action.payload };
    default:
      throw new Error("Invalid Action");
  }
}

function CitiesProvider({ children }) {
  const [{ isLoading, cities }, dispatch] = useReducer(reducer, initialState);

  useEffect(function () {
    dispatch({ type: "loading" });
    async function fetchCities() {
      try {
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
      } catch {
        dispatch({
          type: "cities/failed",
          payload: "There was an error loading cities",
        });
      }
    }
    fetchCities();
  }, []);

  return (
    <CitiesContext.Provider
      value={{
        isLoading,
        cities,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("PostContext was used outside of scope");
  return context;
}

export { CitiesProvider, useCities };
