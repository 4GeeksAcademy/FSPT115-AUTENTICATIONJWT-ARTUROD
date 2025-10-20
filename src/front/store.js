export const initialStore=()=>{
  return{
    token: sessionStorage.getItem("token") || null,
    user: null,
    error: null

  };
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case "LOGIN_SUCCESS":
      sessionStorage.setItem("token", action.payload.token);
      return {
        ...store,
        token: action.payload.token,
        error: null
      };
    case "LOGOUT":
      sessionStorage.removeItem("token");
      return {
        ...store,
        token: null,
        user: null,
        error: null
      };
    case "SET_USER_PROFILE":
      return {
        ...store,
        user: action.payload
      };
    
    case "AUTH_ERROR":
      return {
        ...store,
        error: action.payload
      }
    default:
      return store;
  }    
}
