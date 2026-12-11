import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk("fetchProducts/products",async()=>{
    const result = await axios.get('https://dummyjson.com/products')
    localStorage.setItem("allProducts",JSON.stringify(result.data.products))
    // console.log(result.data.products);
    return result.data.products;
    
})

const productSlice = createSlice({
    name:"product",
    initialState:{
        allProducts:[],
        allProductDummy:[],
        loading:false,
        error:""
    },
    reducers:{
          searchProduct:(state, action)=>{
            state.allProducts = state.allProductDummy.filter(item => item.title.toLowerCase().includes(action.payload)) 
          }
    },
    extraReducers: (builder) => {
    // Add reducers for additional action types here, and handle loading state as needed
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      // Add products to the state array
      state.allProducts = action.payload;
      state.allProductDummy = action.payload;
      state.loading = false;
      state.error = "";
    }),
  
    
    builder.addCase(fetchProducts.pending, (state, action) => {
      // Add products to the state array
      state.allProducts = [];
      state.allProductDummy = [];
      state.loading = true;
      state.error = "";
    }),
    builder.addCase(fetchProducts.rejected, (state, action) => {
      // Add products to the state array
      state.allProducts = [];
      state.loading = false;
      state.error = "API Failed ";
    })

  },

    

})

export const {searchProduct} = productSlice.actions;
export default productSlice.reducer;