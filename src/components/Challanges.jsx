import React from 'react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import Tringle from "../assets/tri-1.png"
import Image1 from "../assets/one-decor.png"
import "../components/Challanges.css"

export default function Challanges() {
    useGSAP(() => {
        gsap.fromTo(".challanges-circle-space-img", {
           scale: 0.8, 
        }, {
            scale: 1.1,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut"
        });

        gsap.to(".challanges-tringle-img", {
            rotate: 360,
            repeat: -1,
            duration: 20,
            ease: "linear"
        })
        gsap.from(".challange-item", {
            opacity: 0,
            x: 100,
            duration: 1,
            stagger: 0.3,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".challanges-right-side",
                start: "top 80%", 
            }
        });

        gsap.set(".challanges-left-side-text > *", { opacity: 0, y: 30 });
        
        gsap.to(".challanges-left-side-text > *", {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out"
        });

        // 2. მარჯვენა აიტემების სტაგერი
        // ჯერ ვამზადებთ საწყის მდგომარეობას
        gsap.set(".challange-item", { opacity: 0, x: 50 });
    })

  return (
    <div className='challanges'>
        <div className='challanges-container'>
            <div className='challanges-left-side'>
                <div className='challanges-left-side-text'>
                    <h2>Always Ready to Take Challange</h2>
                    <p>Notice ipsum dolor sit consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore dolore magna aliqua. enim ad minim veniam quis nostrud exercitation.</p>
                </div>

                <div className='challanges-animation'>
                    <img className='challanges-circle-space-img' src={Image1} alt="circle-space" />
                    <img className='challanges-tringle-img' src={Tringle} alt="circle-space" />
                </div>
            </div>

            <div className='challanges-right-side'>
                <div className='challange-item'>
                    <div className='black-circle'>
                        <span>14</span>
                    </div>
                    <div className='challange-item-text'>
                        <h3>Years Exp.</h3>
                        <p>Excepteur sint occaecat cupidatat proident in sunt.</p>
                    </div>
                </div>

                <div className='challange-item'>
                    <div className='black-circle'>
                        <span>150</span>
                    </div>
                    <div className='challange-item-text'>
                        <h3>Project Done.</h3>
                        <p>Excepteur sint occaecat cupidatat proident in sunt.</p>
                    </div>
                </div>

                <div className='challange-item'>
                    <div className='black-circle'>
                        <span>37</span>
                    </div>
                    <div className='challange-item-text'>
                        <h3>Awards Win</h3>
                        <p>Excepteur sint occaecat cupidatat proident in sunt.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
