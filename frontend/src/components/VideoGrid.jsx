import React from "react";
import VideoCard from "./VideoCard";

export default function VideoGrid({ videos }) {
  if (!videos || videos.length === 0) {
    return <div style={{padding: 20}}>No videos found.</div>;
  }
  return (
    <div className="video-grid">
      {videos.map((v) => (
        <VideoCard key={v._id} video={v} />
      ))}
    </div>
  );
}
