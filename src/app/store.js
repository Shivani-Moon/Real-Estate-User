import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import propertyReducer from "../features/properties/propertySlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    properties: propertyReducer,
  },
});

export default store;
