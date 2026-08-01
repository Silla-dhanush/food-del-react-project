import React from "react";
import "./AppDownload.css";
import assets from "../../assets/assets";

const AppDownload = () => {
  return (
    <div className="app-download" id="mobile-app">
      <h2 className="app-download-heading">
        ForBetter Experience Download Here
      </h2>
      <div className="app-download-images">
        <a href="https://play.google.com/store/apps/details?id=in.amazon.mShop.android.shopping" target="_blank">
          <img src={assets.app_store} alt="get it from play store" />
        </a>
        <a href="http://localhost:5173/?#mobile-app" target="_blank">
        <img src={assets.play_store} alt="" />
        </a>
      </div>
    </div>
  );
};

export default AppDownload;
