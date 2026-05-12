import { createSlice } from "@reduxjs/toolkit";

const savedAuth = JSON.parse(localStorage.getItem("auth"));

const initialState = savedAuth || {
  user: null,
  token: null,
  isAuthenticated: false,
};

const saveAuthToLocalStorage = (state) => {
  localStorage.setItem(
    "auth",
    JSON.stringify({
      user: state.user,
      token: state.token,
      isAuthenticated: state.isAuthenticated,
    })
  );
};

const clearAuthFromLocalStorage = () => {
  localStorage.removeItem("auth");
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      saveAuthToLocalStorage(state);
    },

    registerSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      saveAuthToLocalStorage(state);
    },

    updateProfile: (state, action) => {
      if (state.user) {
        state.user = {
          ...state.user,
          name: action.payload.name,
          email: action.payload.email,
        };
        saveAuthToLocalStorage(state);
      }

      const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = savedUsers.map((u) =>
        u.id === state.user?.id
          ? { ...u, name: action.payload.name, email: action.payload.email }
          : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      clearAuthFromLocalStorage();
    },
  },
});

export const { loginSuccess, registerSuccess, updateProfile, logout } =
  authSlice.actions;

export default authSlice.reducer;