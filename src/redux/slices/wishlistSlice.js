import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name:'wishlist',
    initialState:{
        items:[]
    },
    reducers:{
        //add to wishlist
        addToWishlist(state,action){
            //data comes from action payload
          let  product = action.payload

         let   existingProduct =state.items.find((item)=>item.id==product.id)
            if(existingProduct){
                alert("Product already Exist")
            }
            else{
                state.items.push(product)
                alert("Product added to Wishlist")
            }
        },
         removeFromWishlist(state, action) {
      let productId = action.payload; 
      state.items = state.items.filter((item) => item.id !== productId);//return{...state,items:state.items.filter(data)=>data.id!==productId}
      alert("Product removed from Wishlist");
    }
    }
})

export const {addToWishlist,removeFromWishlist} =wishlistSlice.actions

export default wishlistSlice.reducer