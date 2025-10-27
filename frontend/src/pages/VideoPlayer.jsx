import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import CommentSection from "../components/CommentSection";

export default function VideoPlayer() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    async function fetch() {
      try {
        const res = await api.get(`/videos/${id}`);
        setVideo(res.data);
      } catch (err) {
        // fallback sample
        console.warn("fetch video failed", err);
        setVideo({
          _id: id,
          title: "Sample video",
          videoUrl: "",
          description: "Sample description",
          uploaderName: "Sample Channel",
          views: 1234
        });
      }

      try {
        const c = await api.get(`/comments/${id}`);
        setComments(c.data);
      } catch (err) {
        setComments([]);
      }
    }
    fetch();
  }, [id]);

  async function handleLike() {
    try {
      await api.post(`/videos/${id}/like`);
      // optimistically increase
      setVideo(prev => ({...prev, likes: (prev?.likes||0)+1}));
    } catch (err) { console.warn(err); }
  }

  async function handleDislike() {
    try {
      await api.post(`/videos/${id}/dislike`);
      setVideo(prev => ({...prev, dislikes: (prev?.dislikes||0)+1}));
    } catch (err) { console.warn(err); }
  }

  return (
    <div style={{display:"flex", gap:16, padding:12}}>
      <div style={{flex:2}}>
        <div style={{background:"#000", height:400, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", color:"white"}}>
          {/* Ideally put <video> with src={video.videoUrl} */}
          {video?.videoUrl ? (
            <video width="100%" height="100%" controls src={video.videoUrl} />
          ) : (
            <div>Video placeholder</div>
          )}
        </div>

        <div style={{marginTop:12}}>
          <h2>{video?.title}</h2>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
            <div>
              <div style={{fontWeight:700}}>{video?.uploaderName}</div>
              <div style={{color:"var(--muted)"}}>{video?.views} views • {video?.uploadDate}</div>
            </div>
            <div style={{display:"flex", gap:8}}>
              <button className="btn" onClick={handleLike}>Like {video?.likes || 0}</button>
              <button className="btn" onClick={handleDislike}>Dislike {video?.dislikes || 0}</button>
            </div>
          </div>

          <div style={{marginTop:12}}>
            <p style={{color:"var(--muted)"}}>{video?.description}</p>
          </div>

          <CommentSection videoId={id} comments={comments} onCommentsUpdated={(c)=>setComments(c)} />
        </div>
      </div>

      <aside style={{width:320}}>
        <div style={{background:"rgba(255,255,255,0.02)", padding:12, borderRadius:8}}>
          <h4>Up next</h4>
          <div style={{marginTop:8}}>Related videos will appear here.</div>
        </div>
      </aside>
    </div>
  );
}
