import React from 'react'
import "./Footer.css"
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa'; 

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* 1. ლოგოს სვეტი */}
        <div className="footer-col logo-col">
          <div className="footer-logo">
            <div className="logo-circle">
                <span className="logo-icon">HT</span>
            </div>
          </div>
        </div>

        {/* 2. სერვისების სვეტი */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Rooms</a></li>
            <li><a href="#">Prices</a></li>
            <li><a href="#">Gallery</a></li>
          </ul>
        </div>

        {/* 3. კონტაქტის სვეტი */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p>Flat 55, Reynolds Neck, North Helenaville, FV7007 14WS</p>
          <p className="phone">+2(305) 587-3456</p>
          <p className="email">info@yourhotel.com</p>
          <div className="social-links">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        {/* 4. ნიუსლეთერის სვეტი */}
        <div className="footer-col newsletter-col">
          <h3>Newsletters</h3>
          <p>Stay update with us</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter Email" />
            <button type="submit">Send</button>
          </form>
        </div>

      </div>
    </footer>
  )
}