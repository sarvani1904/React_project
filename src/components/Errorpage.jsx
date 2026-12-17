import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'



function Errorpage() {
  const navigate=useNavigate();
  return (
    <div>
      <h1>404 page not found</h1>
      {/* <button><Link to="/home">go back</Link></button> */}
         <button className='order-btn' onClick={()=>{navigate('/home')}}>go back</button>
        
    </div>
  )
}

export default Errorpage
