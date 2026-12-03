import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    ids: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    toggleCart: (state, action) => {
        if (state.ids.includes(action.payload)) {
            state.ids = state.ids.filter(id => action.payload !== id);
        } else {
            state.ids.push(action.payload);
        };
    },
  },
});

export const { toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
