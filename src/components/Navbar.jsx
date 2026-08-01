import React, { useState } from 'react'
import './Navbar.css'
import assets from '../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = ({setShowLogin}) => {

  const [menu,setMenu] = useState("home");

  return (
    <div className='navbar'>
      <Link to="/"><img src={assets.logo} alt="" className="logo" /></Link>
      <ul className="menu-list">
  <Link to="/" onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</Link>
  <a href="#explore-menu" onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
  <a href="#mobile-app" onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
  <a href="#footer" onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>contact us</a>
      </ul>
      <div className="Navbar-right">
        <input type='search' className="navbar-search-icon" />
        <div className="basket-icon">
          <Link to="/Cart" ><img src={assets.basket_icon} alt="" className='navbar-basket-icon' /></Link>
          <div className="dot"></div>
        </div>
        <button onClick={() => setShowLogin(true)} className='login'>sign in</button>
      </div>
      
    </div>
  )
}

export default Navbar
