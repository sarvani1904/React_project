
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'
import img from '../assets/image.png'

function Navbar({cart=[]}) {
 const naviagate=useNavigate();
  function search(){
    let input_val=document.getElementById("search-bar").value;
    naviagate(`/products?search=${input_val}`)
    input_val="";

  }



  return (
    <nav className="navbar">
      <div className="logoo">
        <img className="logo" src={img}/>
      {/* <h3 style={{fontFamily:"cursive"}}>Lucie Bakes</h3> */}

      </div>
      <ul className="nav-links">
        <li><Link to="/home" className="link">Home</Link></li>
        <li><Link to="/about" className="link">About</Link></li>
        <li><Link to="/contact" className="link">Contact</Link></li>
        <li><Link to="/products" className="link">Products</Link></li>
        <li>
    <Link to="/cart" className="link cart-link">
        <i className="fa-solid fa-cart-shopping"></i>
        <span className="cart-badge">
            {cart.length}
        </span>
    </Link>
</li>
      </ul>

      <div className="search">
        <input id='search-bar' type="text"  placeholder='Search the products'/>
        <button onClick={search} id='search-btn'>Search</button>
      </div>
    </nav>
  )
}

export default Navbar
