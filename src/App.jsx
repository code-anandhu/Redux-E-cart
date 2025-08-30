
import './App.css'

import Header from './Componets/Header';
import Footer from './Componets/Footer';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Products from './pages/Products';
import ViewProducts from './pages/ViewProducts';
import Pnf from './pages/Pnf';
import { SiReactbootstrap } from 'react-icons/si';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';


function App() {


  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/Products' element={<Products />}/>
        <Route path='/ViewProducts/:id' element={<ViewProducts />}/>
        <Route path='/wishlist' element={<Wishlist />}/>
        <Route path='/cart' element={<Cart />}/>

        <Route path='*' element={<Pnf />}/>

      </Routes>
      <Footer />

    </>
  )
}

export default App
