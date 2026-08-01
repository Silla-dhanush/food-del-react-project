import React from "react";
import "./VideoPlayer.css";
import ReactPlayer from "react-player";

const VideoPlayer = () => {
  return (
    <div className="video-player-head">
      <h2>How to order food using our mobile app</h2>
      <div className="Responsive-container">
        <ReactPlayer
          url="https://vimeo.com/76979871"
          controls={true}
          width="100%"
          height="360px"
        />
      </div>
    </div>
  );
};

export default VideoPlayer;
