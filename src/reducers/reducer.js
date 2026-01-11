export const reducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: true, error: null }
    case "GET_MODULES":
      return { ...state, loading: false, data: action.payload }
    case "EDIT_MODULE":
      return {
        ...state,
        data: state.data.map((modulo) =>
          modulo.Categoria === action.payload.Categoria ? action.payload : modulo
        ),
      }
    case "ADD_MODULE":
      return { ...state, data: [...state.data, action.payload] }
    case "DELETE_MODULE":
      return {
        ...state,
        data: state.data.filter((modulo) => modulo.Categoria !== action.payload),
      }
    case 'OPEN_POPUP':
      return { ...state, isPopupOpen: true, popupContent: action.payload }
    case 'CLOSE_POPUP':
      return { ...state, isPopupOpen: false, popupContent: null }
    default:
      return state
  }
}