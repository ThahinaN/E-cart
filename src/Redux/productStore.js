import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./Slice/productSlice.js";
import wishlistSlice from "./Slice/wishlistSlice.js";
import cartSlice from "./Slice/cartSlice.js";

const productStore = configureStore({
    reducer:{
        productReducer:productSlice,
        wishlistReducer: wishlistSlice,
        cartReducer: cartSlice

    }
})

export default productStore;