import React from 'react'
import './LoginPopup.css'
import { useState } from 'react';
import assets from '../../assets/assets';

const LoginPopup = ({setShowLogin}) => {

  const [currState,setCurrState] = useState("Sign-up");
  return (
    <div className='login-popup'>
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" className="login-popup-delete" />
        </div>
        <div className="login-popup-details">
          {currState==="Sign-up"?<input type="text" placeholder='ENTER YOUR NAME' />:<></>}
          <input type="text" placeholder='ENTER YOUR EMAIL' />
          <input type="text" placeholder='KEEP PASSWORD' />
        </div>
        <button className="login-form-button">{currState==="Sign-up"?"create an account":"Login"}</button>
        <div className="popup-condition">
          <input type="checkbox" />
          <p>I agree Trems and Conditions</p>
        </div>
        <div className="change-state">
          {currState==="Sign-up"
          ?<p>Already I have an account. <span className='click-here' onClick={()=> setCurrState("Login")}>click here</span></p>
          :<p>create an account. < span className='click-here' onClick={()=> setCurrState("Sign-up")} >click here</span></p>}
          
        </div>
      </form>
    </div>
  )
}

export default LoginPopup
