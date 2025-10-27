import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    // simple client-side navigation using query param
    navigate(`/?q=${encodeURIComponent(query)}`);
  }

  return (
    <div className="header">
      <div style={{display:"flex", alignItems:"center", gap:12}}>
        <div className="brand">
          <div style={{fontSize:18}}>▶</div>
          <div style={{display:"flex", flexDirection:"column"}}>
            <strong style={{fontSize:16}}>MERNTube</strong>
            <small style={{color:"var(--muted)", fontSize:12}}>YouTube Clone</small>
          </div>
        </div>
      </div>

      <form className="search" onSubmit={handleSearch}>
        <input placeholder="Search videos..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="btn" type="submit">Search</button>
      </form>

      <div style={{display:"flex", gap:12, alignItems:"center"}}>
        {user ? (
          <>
            <div style={{textAlign:"right"}}>
              <div style={{fontWeight:700}}>{user.username}</div>
              <div style={{fontSize:12, color:"var(--muted)"}}>{user.email}</div>
            </div>
            <button onClick={() => navigate(`/channel/${user._id}`)} className="btn">My Channel</button>
            <button onClick={logout} className="btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="link">Sign In</Link>
            <Link to="/register" className="link">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}
