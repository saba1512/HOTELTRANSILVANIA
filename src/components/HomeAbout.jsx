import React, { useRef } from 'react'
import "../components/HomeAbout.css"
import Beach from  "../assets/beach.jpg"
import TopPart from "../assets/top.png"
import BottomPart from "../assets/bottom.png"
import Image1 from "../assets/one-decor.png"
import Image2 from "../assets/two-decor.png"
import Tringle from "../assets/tri-1.png"
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger);

export default function HomeAbout() {
    const containerRef = useRef();

    useGSAP(() => {
        // --- მუდმივი დეკორატიული ანიმაციები ---
        gsap.to(".circle-img, .circle-space-img", {
            scale: 1.1,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut"
        });

        gsap.to(".tringle-img", {
            rotate: 360,
            repeat: -1,
            duration: 20,
            ease: "linear"
        });

        // --- Scroll-ზე გააქტიურებული ანიმაციები ---
        
        // მარცხენა მხარე (სურათი და გამოცდილების ტექსტი)
        gsap.from(".left-side", {
            x: -100,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".left-side",
                start: "top 80%",
            }
        });

        // მარჯვენა მხარე (სათაური, პარაგრაფი, ღილაკი)
        const rightElements = gsap.utils.toArray(".right-side > *");
        gsap.from(rightElements, {
            x: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".right-side",
                start: "top 80%",
            }
        });

    }, { scope: containerRef }); // Scope უზრუნველყოფს, რომ მხოლოდ ამ კომპონენტის ელემენტები დაანიმდეს

  return (
    <div className='home-about' ref={containerRef}>
        <img className='top-part' src={TopPart} alt="Top-part" />
        <div className='home-about-bg'>
            <img className='circle-space-img' src={Image1} alt="" />
            <img className='tringle-img' src={Tringle} alt="" />
            <div className='home-about-container'>
                <img className='circle-img' src={Image2} alt="Circle" />
                
                <div className='left-side'>
                    <div className='left-side-text'>
                        <h3>14 Years of Exp.</h3>
                    </div>
                    <img src={Beach} alt="About-img" />
                </div>

                <div className='right-side'>
                    <h2>Quality Holidays <br /> With Us</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <button className="btn-book">Book Now</button>
                </div>
            </div>
        </div>
        <img className='bottom-part' src={BottomPart} alt="Top-part" />
    </div>
  )
}