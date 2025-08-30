import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addToCart(state, action) {
      let product = action.payload;
      let existingProduct = state.items.find((item) => item.id === product.id);

      if (existingProduct) {
        alert("Product already in cart");
      } else {
        state.items.push({ ...product, quantity: 1, totalPrice: product.price, });
        alert("Product added to cart");
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      //const productId=action.payload
      //return{...state,items:state.items.filter(data)=>data.id!==productId}
    },
    increaseQuantity(state, action) {
      let product = state.items.find((item) => item.id === action.payload);
      if (product) {
        product.quantity += 1;
        product.totalPrice = product.quantity * product.price;
      }
    },
    // increaseQuantity(state, action) {
    //   let product = action.payload;
    //   let existingProduct = state.items.find((item) => item.id === product.id);

    //   if (existingProduct) {
    //     existingProduct.quantity+=1
    //      existingProduct.totalPrice = existingProduct.quantity * product.price;

    //     alert("Product already in cart");
    //   }
    // },
    
    decreaseQuantity(state, action) {
      let product = state.items.find((item) => item.id === action.payload);
      if (product && product.quantity > 1) {
        product.quantity -= 1;
        product.totalPrice = product.quantity * product.price;
      }
    },
   clearCart(state){
    state.items=[]
   }
  }
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity ,clearCart} =CartSlice.actions;
export default CartSlice.reducer;