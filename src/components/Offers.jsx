import React, { useEffect, useRef } from 'react'
import "./Offers.css"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Offer1 from "../assets/offer-img-1.jpg"
import Offer2 from "../assets/offer-img-2.jpg"
import Offer3 from "../assets/offer-img-3.jpg"
import offer4 from "../assets/one-decor.png"

gsap.registerPlugin(ScrollTrigger);

const offersData = [
  { id: 1, title: "Honeymoon Package", discount: "30% OFF", price: "$50.00", desc: "Excepteur sint occaecat cupidatat proident in sunt." },
  { id: 2, title: "Free Breakfast Package", discount: "30% OFF", price: "$50.00", desc: "Excepteur sint occaecat cupidatat proident in sunt." },
  { id: 3, title: "Facial Treatment", discount: "30% OFF", price: "$50.00", desc: "Excepteur sint occaecat cupidatat proident in sunt." },
];

export default function Offers() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    // პაკეტების სათითაოდ შემოსვლა (Stagger)
    gsap.fromTo(el.querySelectorAll('.offer-item'), 
      { opacity: 0, x: -50 }, 
      { opacity: 1, x: 0, duration: 0.8, stagger: 0.2, scrollTrigger: {
          trigger: el.querySelector('.offers-list'),
          start: "top 80%",
        }
      }
    );

    // სურათების შემოსვლა
    gsap.fromTo(el.querySelectorAll('.img-box'), 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1, stagger: 0.3, ease: "back.out(1.7)", scrollTrigger: {
          trigger: el.querySelector('.offers-images'),
          start: "top 70%",
        }
      }
    );

    // offer4 - დეკორაციის სკეილის ანიმაცია (Infinite pulse)
    gsap.to(el.querySelector('.dots-pattern img'), {
      scale: 1.2,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, []);

  return (
    <section className="offers" ref={sectionRef}>
      <div className="offers-container">
        
        <div className="offers-top">
          <div className="offers-title">
            <h2>Hotera Special Offers</h2>
            <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
          <button className="view-all-btn">Book Now</button>
        </div>

        <div className="offers-content">
          <div className="offers-list">
            {offersData.map((item) => (
              <div key={item.id} className="offer-item">
                <div className="offer-circle-img">
                    <span className="discount-tag">{item.discount}</span>
                </div>
                <div className="offer-text">
                  <span className="start-price">Start From {item.price}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="offers-images">
            <div className="img-box main-img"><img src={Offer1} alt="Main" /></div>
            <div className="img-box top-img"><img src={Offer2} alt="Top" /></div>
            <div className="img-box bottom-img"><img src={Offer3} alt="Bottom" /></div>
            <div className="dots-pattern">
              <img src={offer4} alt="decoration" />
            </div> 
          </div>
        </div>
      </div>
    </section>
  )
}