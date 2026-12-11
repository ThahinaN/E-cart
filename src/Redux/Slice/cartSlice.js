import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        addToCart :(state, action)=>{
            const existingProduct = state.find(item => item.id == action.payload.id)
            if(existingProduct){
                existingProduct.quantity ++;
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price;
                state = [existingProduct]
            }
            else {
                state.push({...action.payload, quantity:1,totalPrice :action.payload.price * action.payload.quantity})
            }
        },
        increment :(state, action) =>{
             const existingProduct = state.find(item => item.id == action.payload)
            if(existingProduct){
                existingProduct.quantity ++;
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price;
                

        }
    },
    decrement :(state, action) =>{
             const existingProduct = state.find(item => item.id == action.payload)
            if(existingProduct && existingProduct.quantity > 1){
                existingProduct.quantity --;
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price;
                

        }
    },
     removeCart:(state ,action) => {
           return state = state.filter(item=>item.id !== action.payload)
        },
        emptyCart :(state, action)=>{
            return state =[]
        }

    }
})
export const {addToCart, increment, decrement, removeCart, emptyCart} = cartSlice.actions;
export default cartSlice.reducer;