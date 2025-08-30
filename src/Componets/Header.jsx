import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { IoStorefrontSharp } from "react-icons/io5";
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';


function Header() {

  const wishlistArray = useSelector((state)=>state.wishlistReducer)
  console.log(wishlistArray);
  

  return (
    <div> 
     <Navbar expand="lg" className="bg-dark">
      <Container fluid>
        <Navbar.Brand href="#" className='text-light fs-2'>My Store <IoStorefrontSharp /></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="/" className='text-warning'>My store Home</Nav.Link>
            <Nav.Link href="/Products" className='text-warning'>View products</Nav.Link>
           
           
          </Nav>

             <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Link to={'/wishlist'}>
            <button className='btn text-light'>Wishlist</button>
            </Link>
            <Link to={'/cart'}>
            <button className='btn text-light'>Cart</button>
            </Link>
           
           
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="What r u looking.."
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-warning">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header