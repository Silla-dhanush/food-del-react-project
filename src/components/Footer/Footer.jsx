import React from 'react'
import './Footer.css'
import assets from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id="footer">
        <div className="footer-content">
            <div className='footer-content-left'>
                <img src={assets.logo} alt="" />
                <p>we served better food which is very tasty and andhra style and our delivery team is also service with in less than 10 minutes and our restaurant is facci approved</p>
                <div className="footer-icons">
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery <span className='food-del'>24/7</span></li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            <div className='footer-content-right'>
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 123-4567-890</li>
                    <li>subbu@gmail.com</li>
                </ul>
            </div>
            
        </div>
        <hr />
        <p className='footer-end'>Copyright @ 2024 Subbu. All rights reserved</p>
      
    </div>
  )
}

export default Footer
