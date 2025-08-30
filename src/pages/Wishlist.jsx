import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Row , Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/Slices/cartSlice";
import { removeFromWishlist } from '../redux/slices/wishlistSlice';

function Wishlist() {
const dispatch = useDispatch();
  const wishlistArray = useSelector((state)=>state. wishlistReducer)
  console.log(wishlistArray);
  const [wishlistProducts,setWishlistProducts]=useState([])
useEffect(() => {
  setWishlistProducts(wishlistArray.items);
}, [wishlistArray]);

  console.log(wishlistProducts);
  
  return (
    <div>
      {/* Wishlist with product */}
<Row className='p-6'>
  {
    wishlistProducts.length>0?wishlistProducts.map(item=>(
        <Col>
 <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={item.thumbnail} />
      <Card.Body>
        <Card.Title className='text-center'>{item.title}</Card.Title>
        <Card.Title className='text-center'>{item.price}</Card.Title>
        <div className="d-flex justify-content-between mt-4">
                <Button  onClick={() => dispatch(removeFromWishlist(item.id))} variant="primary"className="px-3 py-2 rounded-3 fw-semibold" >Remove</Button>
                <Button onClick={() => dispatch(addToCart(item))} variant="primary" className="px-3 py-2 rounded-3 fw-semibold">Add To Cart</Button>
        </div>

      </Card.Body>
    </Card>

    </Col>
    )):    <div>
        <Row className='text-center mb-5 '>
           <Col className='flex flex-column mb-5'>
            <img src="https://i.pinimg.com/originals/d0/9f/29/d09f2966d106fa54365348086b61a5ce.gif" alt="" width={'30%'} />
         <h1>Your Wishlist Is Empty</h1>
          <Link to={'/'}>
           <Button className='btn btn-primary mb-4'>Shop More</Button>
          </Link>
           </Col>
        </Row>

      </div>
  }
</Row>



      {/* Empty Wishlist */}
   
    </div>
  )
}

export default Wishlist