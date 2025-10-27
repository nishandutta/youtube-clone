import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function ChannelPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    async function fetchChannel() {
      try {
        const res = await api.get(`/channels/${id}`);
        setChannel(res.data);
        const vres = await api.get(`/videos?channelId=${id}`);
        setVideos(vres.data);
      } catch (err) {
        console.warn("channel fetch failed, using fallback");
        setChannel({
          channelName: "My Channel",
          description: "Welcome to my channel",
          channelBanner: "",
          avatar: "",
          owner: user?._id,
        });
        setVideos([]);
      }
    }
    fetchChannel();
  }, [id, user]);

  async function createVideo(e) {
    e.preventDefault();
    try {
      const res = await api.post("/videos", { title, description, channelId: id });
      setVideos((prev) => [res.data, ...prev]);
      setTitle("");
      setDescription("");
    } catch (err) {
      alert("failed to create video");
    }
  }

  async function deleteVideo(videoId) {
    if (!confirm("Delete this video?")) return;
    try {
      await api.delete(`/videos/${videoId}`);
      setVideos((prev) => prev.filter((v) => v._id !== videoId));
    } catch (err) {
      alert("delete failed");
    }
  }

  return (
    <div style={{ padding: 12 }}>
      {/* Banner Section */}
      <div style={{ position: "relative", marginBottom: 60 }}>
        <div
          style={{
            height: 200,
            borderRadius: 8,
            backgroundColor: "#1e293b",
            backgroundImage: channel?.channelBanner
              ? `url(${channel.channelBanner})`
              : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Avatar */}
        <div
          style={{
            position: "absolute",
            bottom: -40,
            left: 20,
            width: 80,
            height: 80,
            borderRadius: "50%",
            overflow: "hidden",
            border: "3px solid #0f1724",
            background: "#0f1724",
          }}
        >
          {channel?.avatar ? (
            <img
              src={channel.avatar}
              alt="avatar"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#334155",
                color: "white",
                fontWeight: "bold",
                fontSize: 24,
              }}
            >
              {channel?.channelName?.charAt(0) || "?"}
            </div>
          )}
        </div>
      </div>

      {/* Channel Info */}
      <div style={{ marginLeft: 120, marginTop: -20 }}>
        <h2>{channel?.channelName || "Channel"}</h2>
        <p style={{ color: "var(--muted)" }}>{channel?.description}</p>
      </div>

      {/* Create Video Form */}
      {user && user._id === channel?.owner && (
        <div
          style={{
            marginTop: 24,
            background: "rgba(255,255,255,0.02)",
            padding: 12,
            borderRadius: 8,
          }}
        >
          <h3>Create new video</h3>
          <form
            onSubmit={createVideo}
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
          >
            <input
              className="input"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="input"
              rows={4}
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button className="btn" type="submit">
                Create
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Video List */}
      <div style={{ marginTop: 24 }}>
        <h3>Videos</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
            gap: 12,
          }}
        >
          {videos.map((v) => (
            <div
              key={v._id}
              style={{
                background: "rgba(255,255,255,0.02)",
                padding: 8,
                borderRadius: 8,
              }}
            >
              <div style={{ fontWeight: 700 }}>{v.title}</div>
              <div style={{ color: "var(--muted)" }}>{v.views || 0} views</div>
              {user && user._id === channel?.owner && (
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <button className="btn" onClick={() => {/* edit later */}}>
                    Edit
                  </button>
                  <button className="btn" onClick={() => deleteVideo(v._id)}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
