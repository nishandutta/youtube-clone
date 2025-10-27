import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    const res = await register(username, email, password);
    setLoading(false);
    if (!res.success) setErr(res.message || "Registration failed");
    else setSuccess("Registered! Please sign in.");
  }

  return (
    <div style={{maxWidth:520, margin:"20px auto", padding:20, background:"rgba(255,255,255,0.02)", borderRadius:8}}>
      <h2>Register</h2>
      {err && <div style={{color:"salmon"}}>{err}</div>}
      {success && <div style={{color:"lightgreen"}}>{success}</div>}
      <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column", gap:10}}>
        <input className="input" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
          <button className="btn" type="submit" disabled={loading}>{loading ? "Registering..." : "Create account"}</button>
        </div>
      </form>
      <div style={{marginTop:12}}>
        Already have an account? <Link to="/login" className="link">Sign in</Link>
      </div>
    </div>
  );
}
