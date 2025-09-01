import React, { useEffect, useRef } from 'react'
import'./Navbar.css'
import logo from '../../assets/logo.png'
import searchIcon from '../../assets/search_icon.svg'
import bellIcon from '../../assets/bell_icon.svg'
import profileIcon from '../../assets/profile_img.png'
import caretIcon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'


const Navbar = () => {

  const navRef = useRef()

  useEffect(()=>{
    window.addEventListener("scroll",()=>{
      if(window.scrollY >=80){
        navRef.current.classList.add('nav_dark')
      }
      else{
        navRef.current.classList.remove('nav_dark')
      }
    })
  },[])
  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar_left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Show</li>
          <li>Movie</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browser by Language</li>
        </ul>
      </div>
      <div className="navbar_right">
        <img src={searchIcon} alt="" className='icon' />
        <p>Children</p>
        <img src={bellIcon} alt="" className='icon' />

        <div className="navbar_profile">
          <img src={profileIcon} alt="" className='profile'/>
          <img src={caretIcon} alt=""/>

          <div className="dropdown">
            <p onClick={()=>{
              logout()
            }}>Sign Out</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar