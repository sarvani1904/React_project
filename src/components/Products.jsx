import React from 'react'
import './Products.css';
import { Link, Outlet } from 'react-router-dom';
function Products() {

  return (
    <>
<div className='contain'>
  
    <ul className='categoriesList'>
      <li><Link to='cakes'  className='Navlink'>Cakes</Link></li>
      <li><Link to='cookies' className='Navlink'>Cookies</Link></li>
      <li><Link to='breads' className='Navlink'>Breads</Link></li>
      <li><Link to='pastries' className='Navlink'>Pastries</Link></li>
    </ul>
    <Outlet/> 
    {/* when we are routing parent to child use outlet */}
       
</div>
  
    </>
  )
}

export default Products
