import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Products from './components/Products.jsx'
import Errorpage from './components/Errorpage'
import Footer from './components/Footer'
import DisplayProducts from './components/DisplayProducts'
import Cart from './components/Cart.jsx'
import { useEffect } from 'react'
import {ErrorBoundary} from 'react-error-boundary';
import Fallback from './Fallback.jsx'

function App() {
  const[cart,setcart]=useState(()=>{
    return JSON.parse(localStorage.getItem('cart'))|| [];
});

     useEffect(()=>{
          localStorage.setItem('cart',JSON.stringify(cart));
  
      },[cart])

  return(
    <>

    <BrowserRouter>
    <Navbar/>
   

    <Routes>

    <Route path='/home' element={
      <>
      <Home/>
       <Footer/>
      </>
  }/>
    <Route path='/about' element={<><About/> <Footer/> </>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/products' element={<Products/>}>
      <Route index element={
        <ErrorBoundary fallback={<Fallback/>}>
          <DisplayProducts cart={cart} setcart={setcart}/>
        </ErrorBoundary>
      }/>
      <Route path=":categoryName" element={<ErrorBoundary fallback={<Fallback/>}>
        <DisplayProducts cart={cart} setcart={setcart}  />
      </ErrorBoundary>}/>
    </Route>
    <Route path='*' element={<Errorpage/>}/>
    <Route path='/' element={<Home/>}/>
    <Route path='/cart' element={<Cart  cart={cart} setcart={setcart}/>}/>

    </Routes>
    
    
    </BrowserRouter>
    </>
  )
}

export default App
