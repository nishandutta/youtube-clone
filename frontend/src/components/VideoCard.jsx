import React from "react";
import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  // video: { _id, title, thumbnailUrl, uploaderName, views }
  return (
    <div className="video-card">
      <Link to={`/video/${video._id}`} style={{textDecoration: "none", color: "inherit"}}>
        <div className="thumbnail">
          {video.thumbnailUrl ? (
            <img src={video.thumbnailUrl} alt={video.title} style={{width:"100%", height:"100%", objectFit:"cover", borderRadius:8}} />
          ) : (
            <div style={{padding:12}}>{video.title.slice(0,35)}</div>
          )}
        </div>
        <div className="video-title">{video.title}</div>
        <div className="video-meta">{video.uploaderName || "Unknown Channel"} • {video.views || 0} views</div>
      </Link>
    </div>
  );
}
