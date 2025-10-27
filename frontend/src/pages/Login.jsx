import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Login() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErr(null);
    const res = await login(email, password);
    if (!res.success) setErr(res.message || "Login failed");
  }

  return (
    <div style={{maxWidth:520, margin:"20px auto", padding:20, background:"rgba(255,255,255,0.02)", borderRadius:8}}>
      <h2>Sign In</h2>
      {err && <div style={{color:"salmon"}}>{err}</div>}
      <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column", gap:10}}>
        <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
          <button className="btn" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
        </div>
      </form>
      <div style={{marginTop:12}}>
        New? <Link to="/register" className="link">Create an account</Link>
      </div>
    </div>
  );
}
