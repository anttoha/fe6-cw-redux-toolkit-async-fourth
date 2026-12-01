import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    loading: false,
    search: "",
};

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        try {
            const response = await fetch("https://dummyjson.com/products?limit=30");
            const data = await response.json();
            return data.products
        } catch (error) {
            
        }
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, state => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload
            })
    }
});

export const {setSearch} = productsSlice.actions;
export default productsSlice.reducer;