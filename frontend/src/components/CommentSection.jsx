import React, { useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function CommentSection({ videoId, comments: initialComments = [], onCommentsUpdated }) {
  const { user } = useAuth();
  const [comments, setComments] = useState(initialComments || []);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function addComment() {
    if (!user) { alert("Log in to comment"); return; }
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await api.post(`/comments/${videoId}`, { text });
      const newComment = res.data;
      const updated = [newComment, ...comments];
      setComments(updated);
      setText("");
      onCommentsUpdated?.(updated);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to add comment");
    } finally { setLoading(false); }
  }

  async function deleteComment(id) {
    if (!confirm("Delete this comment?")) return;
    try {
      await api.delete(`/comments/${videoId}/${id}`);
      const updated = comments.filter(c => c._id !== id);
      setComments(updated);
      onCommentsUpdated?.(updated);
    } catch (err) {
      alert("Could not delete comment");
    }
  }

  return (
    <div style={{marginTop:16}}>
      <h3>Comments ({comments.length})</h3>
      {user ? (
        <div style={{marginBottom:12}}>
          <textarea rows={3} placeholder="Add a public comment" value={text} onChange={(e) => setText(e.target.value)} className="input" />
          <div style={{display:"flex", justifyContent:"flex-end", gap:8, marginTop:8}}>
            <button className="btn" onClick={addComment} disabled={loading}>{loading ? "Posting..." : "Comment"}</button>
          </div>
        </div>
      ) : (
        <div style={{color:"var(--muted)", marginBottom:12}}>Log in to post comments.</div>
      )}

      <div>
        {comments.map(c => (
          <div key={c._id} className="comment">
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700}}>{c.user?.username || "User"}</div>
                <div className="meta">{new Date(c.createdAt).toLocaleString()}</div>
              </div>
              {user && c.user && user._id === c.user._id && (
                <button onClick={() => deleteComment(c._id)} className="btn">Delete</button>
              )}
            </div>
            <div style={{marginTop:8}}>{c.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
