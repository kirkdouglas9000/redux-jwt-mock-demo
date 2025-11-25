import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isLoggedIn: false
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      const { email } = action.payload;

      state.user = { email };
      state.token = "fake-jwt-" + Math.random().toString(36).substring(2);
      state.isLoggedIn = true;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
