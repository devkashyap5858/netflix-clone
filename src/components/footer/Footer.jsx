import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'




const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer_icon">
        <a href="https://www.facebook.com/netflix/" target='blank'><img src={facebook_icon} alt="" /></a>
        <a href="https://www.instagram.com/netflix_in/" target='blank'><img src={instagram_icon} alt="" /></a>
        <a href="https://x.com/netflix" target='blank'> <img src={twitter_icon} alt="" /></a>
        <a href="https://www.youtube.com/channel/UCZSNzBgFub_WWil6TOTYwAg" target='blank'><img src={youtube_icon} alt="" /></a>
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help centre</li>
        <li>Gift cart</li>
        <li>Media Centre</li>
        <li>Investor Relation</li>
        <li>Jobs</li>
        <li>Terms of use</li>
        <li>Privacy</li>
        <li>Legal Notice</li>
        <li>Cookie Preference</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='copy_right_text'>© 1997-2025 Netflix, Inc.</p>
    </div>
  )
}

export default Footer