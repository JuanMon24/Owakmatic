import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { reducer } from '../reducers/reducer'
import { fetchData } from '../utils/js/fetchData'

export const initialState = {
  data: [],
  loading: false,
  isPopupOpen: false,
  popupContent: null,
  error: null,
}

export const GlobalContext = createContext()

const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: "SET_LOADING" });
      try {
        const data = await fetchData();
        dispatch({ type: "GET_MODULES", payload: data });
      } catch (error) {
        dispatch({ type: "SET_ERROR", payload: error.message });
      }
    };
    loadData();
  }, []);
 
  // Popup
  // Open Function
  const openPopup = (content) => {
    dispatch({ type: 'OPEN_POPUP', payload: content })
  }
  // Close Function
  const closePopup = () => {
    dispatch({ type: 'CLOSE_POPUP' })
  }
  const contextValue = {
    state,
    dispatch,
    openPopup,
    closePopup,
  }
  return (
    <GlobalContext.Provider value={contextValue}>
      {children}
    </GlobalContext.Provider>
  )
}

export default GlobalProvider

export const useGlobalContext = () => useContext(GlobalContext)