import React from 'react'


function LandingPage() {
  return (
    <div>
       <div className='content p-0 20px' style={{backgroundImage:`url('https://static.vecteezy.com/system/resources/previews/048/909/710/non_2x/amazed-young-woman-shopaholic-holding-colorful-shopping-bags-and-look-amused-at-next-shop-buying-things-in-store-standing-over-blue-background-photo.jpg')`, backgroundSize:'cover', backgroundPosition:'70%', height:'100vh' }}>
        <h1 style={{fontSize:'3rem', fontWeight:'700', marginBottom:'1rem',padding:'60px',paddingBottom:'30px'}} >Welcome to Mystore <br />
         <span style={{fontSize:'3rem', fontWeight:'500'}}>
           Your 
           choice here..
         </span></h1>
         <p className='fs-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt iure atque quos cum suscipit amet! <br /> Enim doloremque, quas tenetur ipsum nulla suscipit natus rem iure neque assumenda dolorum, facere temporibus!</p>
         <p className='fs-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore sed sequi ipsam dolore in deleniti <br /> praesentium libero corrupti blanditiis eius cum, eveniet deserunt beatae numquam quis. Sit explicabo illo culpa!</p>
         
         <div className='btn-1'>
          <button style={{padding:'12px 24px', fontSize:'1.1rem' , backgroundColor:''}}>Shop now</button>

         </div>
         

       </div>
       {/* main content */}

        </div>
  )
}

export default LandingPage