import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../Componets/Card';
import { FaArrowDown } from "react-icons/fa6";
import { FaRupeeSign } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { addToWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';



function ViewProducts() {
  // use dispatch 

  const dispatch = useDispatch()


  // api fetching 

  // 1 ) to get current id from the url 
  // const params = useParams()
  // log(params) => {id: '7'}
  const {id} = useParams()
  console.log(id); // const params = {id: '7'}=>{id} = 7

  // create a state for holding array data 

  const [view , setView] = useState({})

  // define base url 

  const baseUrl = `https://dummyjson.com/products/${id}` 

  // define function for api fetching 

  const ViewProducts=async()=>{
    const response = await fetch(baseUrl)
    console.log(response);
    const res = await response.json()
    console.log(res); // object
    setView(res)
    
   
    
    
    
  }

  console.log(view);
  
  // create useEffect 

  useEffect(()=>{
      ViewProducts()
    },[])
  
  
  
  return (
    <div>

      <div className="row shadow rounded p-4 bg-light" >
        <div className="col-8 bg-primary">
          <img src={view.thumbnail} alt="" width={'600px'} style={{borderRadius:'8px', height:'auto'}}/>
        </div>
        <div className="col-4">
         <h1>{view.title}</h1>
         <p className='text-muted'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, illum. Qui enim quaerat, optio ab necessitatibus ut aperiam nemo. Modi saepe quibusdam blanditiis asperiores dolores cum ullam impedit rem tempora! Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, dignissimos incidunt maiores accusantium accusamus, tempora quos porro nobis ex pariatur facere aspernatur tenetur, recusandae veritatis laudantium! Eaque eum voluptatum ea?</p>
         <ul>
          <li>DESCRIPTION</li>
          <li>SPECIFICATION</li>
          <li>MORE INFO</li>
          <li>KEY FEATURES</li>
          <div className='text-warning'>★★★★☆ 3.6</div>
          <p><FaArrowDown />86%  <FaRupeeSign />350 </p>
         </ul>
         <div className='d-flex gap-3 mt-3'>
          <button onClick={()=>dispatch(addToWishlist(view))} className='btn btn-primary'>Add to Wishlist</button>
          <button  onClick={()=>dispatch(addToCart(view))}  className='btn btn-outline-secondary'>Add to cart</button>

         </div>
        </div>
      </div>
        </div>
  )
}

export default ViewProducts