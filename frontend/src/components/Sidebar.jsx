import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div style={{marginBottom:12}}>
        <div className="brand">MERNTube</div>
        <div style={{fontSize:12, color:"var(--muted)"}}>A MERN YouTube clone</div>
      </div>

      <nav style={{marginTop:12, display:"flex", flexDirection:"column", gap:8}}>
        <Link to="/" className="link">Home</Link>
        <a className="link">Shorts</a>
        <a className="link">Subscriptions</a>
        <hr style={{borderColor:"rgba(255,255,255,0.03)"}} />
        <div style={{fontSize:12, color:"var(--muted)"}}>Categories</div>
        <a className="link">Music</a>
        <a className="link">Gaming</a>
        <a className="link">Education</a>
        <a className="link">Tech</a>
      </nav>
    </aside>
  );
}
