import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import VideoGrid from "../components/VideoGrid";
import api from "../api";
import { useLocation } from "react-router-dom";

const SAMPLE_VIDEOS = [
  {
    _id: "video01",
    title: "Learn React in 30 Minutes",
    thumbnailUrl: "",
    uploaderName: "Code with John",
    views: 15200,
    category: "Education",
    description: "A quick tutorial to get started with React."
  },
  {
    _id: "video02",
    title: "Build a MERN project",
    thumbnailUrl: "",
    uploaderName: "Dev Channel",
    views: 8200,
    category: "Tech",
    description: "MERN stack walkthrough."
  }
];

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [filters, setFilters] = useState(["All","Education","Tech","Music","Gaming","Lifestyle"]);
  const [activeFilter, setActiveFilter] = useState("All");
  const location = useLocation();

  // parse query for search
  const q = new URLSearchParams(location.search).get("q") || "";

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await api.get("/videos"); // expects array of videos
        setVideos(res.data);
      } catch (err) {
        // fallback to sample data if backend not ready
        console.warn("Using sample videos (backend may be offline)");
        setVideos(SAMPLE_VIDEOS);
      }
    }
    fetchVideos();
  }, []);

  const filtered = videos.filter(v => {
    const passesFilter = activeFilter === "All" || v.category === activeFilter;
    const passesSearch = !q || v.title.toLowerCase().includes(q.toLowerCase());
    return passesFilter && passesSearch;
  });

  return (
    <div className="app-shell">
      <Sidebar />
      <main style={{padding:12}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
          <h2>Home</h2>
        </div>

        <div className="filters">
          {filters.map(f => (
            <button key={f} className="filter-btn" onClick={() => setActiveFilter(f)} style={activeFilter === f ? {border:`1px solid var(--accent)`} : {}}>
              {f}
            </button>
          ))}
        </div>

        <div>
          <VideoGrid videos={filtered} />
        </div>
      </main>
    </div>
  );
}
