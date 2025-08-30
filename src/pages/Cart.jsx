import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { useSelector, useDispatch } from "react-redux";
import {   clearCart, decreaseQuantity,  increaseQuantity,  removeFromCart,} from "../Redux/Slices/cartSlice";

function Cart() {
  const dispatch = useDispatch();
const cartArray = useSelector((state)=>state.cartReducer)
  const [cartProducts,setCartProducts]=useState([])

  const Buynow=()=>{
    if(confirm("Are sure to buy this item?")){
      alert("Order Placed Successfully")
      dispatch(clearCart())
      setTotalPrice("")
    }
    else{
      alert("Check your cart")
    }
  }
  useEffect(()=>{
    setCartProducts(cartArray.items || [])
  },[cartArray])

 const total = cartProducts.reduce((p, item) => p + item.totalPrice,0);

  return (
    <div>
      <Row className="p-5">
        <Col>
          <h3>Products Details</h3>
          <Table striped className="shadow">
            <thead>
              <tr>
                <th> Id</th>
                <th>Title</th>
                <th>Image</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartProducts.length > 0 ? (
                cartProducts.map((item) => (
                  <tr key={item.id}>
                    <td>{item.quantity}</td>
                    <td>{item.title}</td>
                    <td>
                      <img src={item.thumbnail} width={"70px"} alt={item.title}/>
                    </td>
                    <td>
                      <div className="d-flex justify-content-evenly">
                        <button onClick={() => dispatch(decreaseQuantity(item.id))}className="btn btn-secondary" >
                          -
                        </button>
                        <input type="text"readOnly style={{ width: "30px", textAlign: "center" }} value={item.quantity} />
                        <button onClick={() => dispatch(increaseQuantity(item.id))} className="btn btn-secondary">
                          +
                        </button>
                      </div>
                    </td>
                    <td>${item.totalPrice}</td>
                    <td>
                      <button onClick={() => dispatch(removeFromCart(item.id))} className="btn btn-danger" >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    Cart is empty
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Col>
        <Col className="p-5">
          <div className="card p-3 text-center shadow">
            <h3 className="text-center">Cart Summary</h3>
         <h1>Total :${total} </h1>
            <button
              className="btn btn-success my-3"
              style={{ width: "140px", margin: "auto" }}
              disabled={cartProducts.length === 0}
             onClick={() => dispatch(Buynow())}
            >
              Buy Now
            </button>
            <button
              onClick={() => dispatch(clearCart())}
              className="btn btn-warning my-2"
              style={{ width: "140px", margin: "auto" }}
              disabled={cartProducts.length === 0}
            >
              Clear Cart
            </button>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default Cart;