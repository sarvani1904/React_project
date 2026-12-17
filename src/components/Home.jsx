import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Home.css'
import image from '../assets/bakery2.avif'
function Home() {
  return (
    <>
    <main className='main'>
        <div className="content">
            <h5>Indulge in our</h5>
        <h1 id='heading'><b>BAKE WITH LOVE</b></h1>
        <p>From the aroma of freshly baked bread to the sweetness of our cakes and pastries, every recipe is carefully crafted with love. Reach out to us to place an order or ask about our many menu options. We would love to help you create a memorable dessert experience</p>
        <button className='order-btn'>Order now</button>
        </div>
        <img className="bakeimg"src={image} alt="" />

    </main>

    </>
  )
}

export default Home
