import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
        <div className="header-container">
            <h2 className='header-heading'>Order Your Favourite Food here</h2>
            <p className='header-para'>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingrediants and culinar expertise Our mission is to satisfy our cravings and elevate your dining experisoion, one delicious meal at a time</p>
            <button className='header-button'>View Menu</button>
        </div>
    </div>
  );
}

export default Header
