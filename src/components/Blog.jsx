import React, { useEffect, useRef } from 'react'
import "./Blog.css"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Blog1 from "../assets/news-image-1.jpg"
import Blog2 from "../assets/news-image-2.jpg"
import Blog3 from "../assets/news-image-3.jpg"

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    id: 1,
    date: "2 Sep, 2024",
    author: "admin",
    title: "Disclosing the Secrets of Success in Hotera.",
    img: Blog1
  },
  {
    id: 2,
    date: "3 Sep, 2024",
    author: "admin",
    title: "The Top Hotel Trends to Watch in 2024.",
    img: Blog2
  },
  {
    id: 3,
    date: "4 Sep, 2024",
    author: "admin",
    title: "Seven Best Things To Do In Buckeye Arizona.",
    img: Blog3
  }
];

export default function Blog() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    // სათაურისა და ღილაკის შემოსვლა
    gsap.fromTo(el.querySelector('.blog-header'), 
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: {
          trigger: el.querySelector('.blog-header'),
          start: "top 90%",
        }
      }
    );

    // ბლოგის ქარდების ანიმაცია
    gsap.fromTo(el.querySelectorAll('.blog-card'), 
      { 
        opacity: 0, 
        y: 100 
      },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        stagger: 0.2, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: el.querySelector('.blog-grid'),
          start: "top 85%",
        }
      }
    );

  }, []);

  return (
    <section className="blog-section" ref={sectionRef}>
      <div className="brush-divider"></div>

      <div className="blog-container">
        <div className="blog-header">
          <div className="blog-title-area">
            <h2>Stay Update with Our Hotel</h2>
            <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
          <button className="discover-btn">Discover New</button>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-img-wrapper">
                <img src={post.img} alt={post.title} />
              </div>
              <div className="blog-info">
                <span className="blog-meta">on {post.date} / by {post.author}</span>
                <h3>{post.title}</h3>
                <div className="blog-arrow">→</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}