
import React from 'react';
import './About.css';
import image from '../assets/bakery_img.jpg'

function About() {
  return (
    <section className="about" id="about">

      <div className="about-img">
        <img src={image} alt="Fresh bakery products" />
      </div>

      <div className="about-content">
        <h4>Discover Our Story</h4>

        <h1>About Our Bakery</h1>
        
        <h3>Baking Happiness, One Bite at a Time!</h3>

        <p>
          Welcome to our bakery, where every bite is
          made with love and passion. We believe that
          great baking starts with fresh ingredients,
          traditional recipes and creativity.
        </p>

        <p>
          From freshly baked breads to delicious cakes,
          cookies and pastries, we bring you quality
          and taste in every bite.
        </p>

        <button className="about-btn">Read More</button>
      </div>

    </section>
  );
}

export default About;
