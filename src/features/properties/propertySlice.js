import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../utils/api";

const initialState = {
  list: [],
  status: "idle",
  error: null,
};

export const fetchProperties = createAsyncThunk(
  "properties/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/properties");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const addProperty = createAsyncThunk(
  "properties/add",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post("/properties", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const editProperty = createAsyncThunk(
  "properties/edit",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/properties/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const deleteProperty = createAsyncThunk(
  "properties/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/properties/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const propertySlice = createSlice({
  name: "properties",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProperties.pending, (s) => {
      s.status = "loading";
    });
    b.addCase(fetchProperties.fulfilled, (s, a) => {
      s.status = "succeeded";
      s.list = a.payload;
    });
    b.addCase(fetchProperties.rejected, (s, a) => {
      s.status = "failed";
      s.error = a.payload || a.error;
    });

    b.addCase(addProperty.fulfilled, (s, a) => {
      s.list.unshift(a.payload);
    });
    b.addCase(editProperty.fulfilled, (s, a) => {
      const idx = s.list.findIndex((p) => p.id === a.payload.id);
      if (idx !== -1) s.list[idx] = a.payload;
    });
    b.addCase(deleteProperty.fulfilled, (s, a) => {
      s.list = s.list.filter((p) => p.id !== a.payload);
    });
  },
});

export default propertySlice.reducer;
