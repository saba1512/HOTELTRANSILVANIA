import React, { useEffect, useRef } from 'react'
import "./Rooms.css"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Room1 from "../assets/1.jpg" 
import Room2 from "../assets/2.jpg" 
import Room3 from "../assets/3.jpg" 
import Room4 from "../assets/4.jpg" 
import Room5 from "../assets/5.jpg" 

gsap.registerPlugin(ScrollTrigger);

const roomsData = [
  { id: 1, title: "Balcony Room", price: "$50.00", img: Room1, class: "room-small" },
  { id: 2, title: "Superior Room", price: "$50.00", img: Room2, class: "room-large" },
  { id: 3, title: "Sea View Room", price: "$50.00", img: Room3, class: "room-small" },
  { id: 4, title: "Delux Room", price: "$50.00", img: Room4, class: "room-small" },
  { id: 5, title: "Luxury Suite Room", price: "$50.00", img: Room5, class: "room-small" },
];

export default function Rooms() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    // სათაურის ანიმაცია
    gsap.fromTo(el.querySelector('.rooms-header'), 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, scrollTrigger: {
          trigger: el.querySelector('.rooms-header'),
          start: "top 85%",
        }
      }
    );

    // ქარდების ანიმაცია (შემოდიან ქვემოდან სათითაოდ)
    gsap.fromTo(el.querySelectorAll('.room-card'), 
      { 
        opacity: 0, 
        y: 60,
        scale: 0.9 
      },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.8, 
        stagger: 0.15, // თითოეულ ქარდს შორის დაშორება დროსა და სივრცეში
        ease: "power2.out",
        scrollTrigger: {
          trigger: el.querySelector('.rooms-grid'),
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section className="rooms" ref={sectionRef}>
      <div className="rooms-header">
        <h2>Room & Suites</h2>
        <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </div>

      <div className="rooms-grid">
        {roomsData.map((room) => (
          <div key={room.id} className={`room-card ${room.class}`}>
            <img src={room.img} alt={room.title} />
            <div className="room-info">
              <h3>{room.title}</h3>
              
              <div className="info-wrapper">
                <div className="default-box">
                    <span>FROM {room.price}</span>
                </div>

                <div className="hover-box">
                    <div className="stars">★★★★★</div>
                    <p>Excepteur sint occaecat cupidatat proident in sunt in culpa qui officia deserunt mollit anim.</p>
                    <button className="book-btn">Book Now</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}