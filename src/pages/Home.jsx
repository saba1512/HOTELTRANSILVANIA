import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import '../pages/Home.css';
import HomeAbout from '../components/HomeAbout';
import Challanges from '../components/Challanges';
import Rooms from '../components/Rooms';
import Offers from '../components/Offers';
import chairUmbrela from "../assets/chair-umbrela.png"
import Blog from '../components/Blog';
import Footer from '../components/Footer';

const Home = () => {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
        gsap.from(".subtitle", {
            x: -150,
            opacity: 0,
            duration: 1,
        });
        gsap.from(".title", {
            x: -150,
            opacity: 0,
            duration: 1.2,
        });
        gsap.from(".description", {
            x: -150,
            opacity: -0.2,
            duration: 1.4,
        });
        gsap.from(".btn-book", {
            x: -150,
            opacity: 0,
            duration: 1.6,
        })
        gsap.from(".hero-image", {
          x: 150,
          duration: 1.2,
          opacity:0,
        })
    }, comp);    
    return () => ctx.revert();
  }, []);

  return (
    <div className="home" ref={comp}>
      <header className="hero">
        <div className="hero-content">
          <span className="subtitle">this is your choice</span>
          <h1 className="title">
            WHERE COMFORT <br /> 
            MEETS <span>LUXURY</span>
          </h1>
          <p className="description">
            There are everything what you may need. Lorem ipsum, dolor sit amet consectetur 
            adipisicing elit. Incidunt molestiae maxime, laboriosam cumque magnam totam 
            cum quidem ullam eum vero dolorum accusantium ducimus placeat officiis? there 
            are everything what you may need
          </p>
          <button className="btn-book">Book Now</button>
        </div>
        
        <div className="hero-image">
          <img src={chairUmbrela} alt="Luxury Resort" />
        </div>
      </header>
      <HomeAbout />
      <Challanges />
      <Rooms />
      <Offers />
      <Blog />
      <Footer />
    </div>
  );
};

export default Home;
