import React, { useEffect, useState } from 'react'
import Card from '../Componets/Card'

function Products() { 

  //1 Define base Url
  const baseUrl = 'https://dummyjson.com/products'

  // create a state for holding array data 

  const [products, setProducts]=useState([])

  // Define function for api fetching 

  const fetchData = async()=>{
      const response = await fetch (baseUrl)
      console.log(response);
      const res=await response.json()
      console.log(res.Products);
      setProducts(res.products)
      
      
  }
  console.log(products);
  
  // create useEffect 

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <div>
      <Card products={products}/>
        
        </div>
  )
}

export default Products