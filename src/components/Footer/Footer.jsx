import React from 'react'
import './Footer.css'
import YouTube_icon from '../../assets/youtube_icon.png'
import Twitter_icon from '../../assets/twitter_icon.png'
import Insta_icon from '../../assets/instagram_icon.png'
import FaceBook_icon from '../../assets/facebook_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={Insta_icon} alt="" />
        <img src={FaceBook_icon} alt="" />
        <img src={Twitter_icon} alt="" />
        <img src={YouTube_icon} alt="" />
      </div>

      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'>© 2025 Netflix Clone.</p>
    </div>
  )
}

export default Footer
