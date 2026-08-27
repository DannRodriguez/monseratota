import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  username: null,
  role: null,
  roleId: null,
  token: null,
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setCredentials: (state, action) => {
      state.username = action.payload.username;
      state.role = action.payload.role;
      state.roleId = action.payload.roleId;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.username = null;
      state.role = null;
      state.roleId = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
