"use client";
import React from "react";

const YouTubeEmbed = ({ className }) => {
  const videoId = "h-Qvw3hj5Hk";

  return (
    <div className={`w-full max-w-4xl aspect-video mx-auto ${className}`}>
      <iframe
        className="w-full h-full rounded-xl shadow-lg"
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default YouTubeEmbed;
