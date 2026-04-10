import { useState } from "react"

const dummy = [
  { id: 1, title:"Morning Yoga for Kids", by:"Rahul Sharma", likes:320, comments:45, duration:"12:34", status:"active", date:"2 Apr 2026",
    url:"https://www.w3schools.com/html/mov_bbb.mp4", thumb:"https://picsum.photos/seed/yoga/640/360" },
  { id: 2, title:"Healthy Lunch Ideas", by:"Priya Singh", likes:180, comments:23, duration:"8:20", status:"active", date:"1 Apr 2026",
    url:"https://www.w3schools.com/html/movie.mp4", thumb:"https://picsum.photos/seed/lunch/640/360" },
  { id: 3, title:"Bedtime Stories", by:"Arjun Mehta", likes:540, comments:88, duration:"22:10", status:"active", date:"31 Mar 2026",
    url:"https://www.w3schools.com/html/mov_bbb.mp4", thumb:"https://picsum.photos/seed/bedtime/640/360" },
  { id: 4, title:"Art & Craft Tutorial", by:"Sneha Patel", likes:90, comments:12, duration:"15:45", status:"inactive", date:"30 Mar 2026",
    url:"https://www.w3schools.com/html/movie.mp4", thumb:"https://picsum.photos/seed/craft/640/360" },
  { id: 5, title:"Outdoor Activities", by:"Vikram Das", likes:410, comments:56, duration:"18:00", status:"active", date:"29 Mar 2026",
    url:"https://www.w3schools.com/html/mov_bbb.mp4", thumb:"https://picsum.photos/seed/outdoor/640/360" },
  { id: 6, title:"Reading Together", by:"Ananya Roy", likes:260, comments:34, duration:"10:15", status:"active", date:"28 Mar 2026",
    url:"https://www.w3schools.com/html/movie.mp4", thumb:"https://picsum.photos/seed/reading/640/360" },
]

function VideoModal({ video, onClose }) {
  if (!video) return null

  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:2000,
      background:"rgba(0,0,0,0.92)", backdropFilter:"blur(10px)",
      display:"flex", alignItems:"center", justifyContent:"center",
      padding:"20px"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width:"100%", maxWidth:"860px",
        background:"#0d1117", border:"1px solid #1e2535",
        borderRadius:"18px", overflow:"hidden", position:"relative"
      }}>
        <button onClick={onClose} style={{
          position:"absolute", top:"16px", right:"16px", zIndex:10,
          background:"rgba(0,0,0,0.7)", backdropFilter:"blur(8px)",
          border:"1px solid rgba(255,255,255,0.2)",
          borderRadius:"50%", color:"#fff", cursor:"pointer",
          width:"36px", height:"36px", fontSize:"20px",
          display:"flex", alignItems:"center", justifyContent:"center",
          transition:"all 0.2s ease"
        }} onMouseEnter={e => e.target.style.background = "rgba(225,48,108,0.8)"}
           onMouseLeave={e => e.target.style.background = "rgba(0,0,0,0.7)"}>
          ✕
        </button>

        <div style={{ position:"relative", background:"#000", aspectRatio:"16/9" }}>
          <video
            src={video.url}
            controls
            autoPlay
            style={{ width:"100%", height:"100%", display:"block", objectFit:"contain" }}
          />
        </div>

        <div style={{ padding:"20px 24px" }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:"16px" }}>
            <div style={{ flex:1 }}>
              <h2 style={{ fontSize:"18px", fontWeight:"600", color:"#f1f5f9", margin:"0 0 6px" }}>{video.title}</h2>
              <div style={{ fontSize:"13px", color:"#4b5563" }}>
                Uploaded by <span style={{ color:"#9ca3af" }}>{video.by}</span> · {video.date}
              </div>
            </div>
          </div>

          <div style={{ display:"flex", gap:"24px", marginTop:"16px", paddingTop:"16px", borderTop:"1px solid #1e2535", flexWrap:"wrap" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ fontSize:"18px" }}>❤️</span>
              <span style={{ fontSize:"15px", color:"#e1306c", fontWeight:"600" }}>{video.likes.toLocaleString()}</span>
              <span style={{ fontSize:"12px", color:"#4b5563" }}>likes</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ fontSize:"18px" }}>💬</span>
              <span style={{ fontSize:"15px", color:"#6fa8f5", fontWeight:"600" }}>{video.comments}</span>
              <span style={{ fontSize:"12px", color:"#4b5563" }}>comments</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ fontSize:"18px" }}>⏱️</span>
              <span style={{ fontSize:"15px", color:"#d1d5db", fontWeight:"600" }}>{video.duration}</span>
            </div>
            <div style={{ marginLeft:"auto" }}>
              <span style={{
                padding:"4px 12px", borderRadius:"99px", fontSize:"12px",
                background: video.status === "active" ? "rgba(52,211,153,0.12)" : "rgba(107,114,128,0.12)",
                color: video.status === "active" ? "#34d399" : "#6b7280",
                border: `1px solid ${video.status === "active" ? "rgba(52,211,153,0.25)" : "rgba(107,114,128,0.25)"}`
              }}>{video.status}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Videos() {
  const [videos, setVideos] = useState(dummy)
  const [playing, setPlaying] = useState(null)
  const [search, setSearch] = useState("")
  const [isGridView, setIsGridView] = useState(true)

  const data = videos.filter(v =>
    v.title.toLowerCase().includes(search.toLowerCase()) ||
    v.by.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      height: "100vh",
      overflow: "hidden",
      background: "#0a0e17",
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap');
        
        /* Grid View Styles */
        .video-card {
          cursor: pointer;
          transition: all 0.3s ease;
          background: #0f1117;
          border: 1px solid #1e2535;
          border-radius: 12px;
          overflow: hidden;
        }
        .video-card:hover {
          transform: translateY(-4px);
          border-color: #e1306c;
          box-shadow: 0 8px 24px rgba(225,48,108,0.12);
        }
        .video-card:hover .video-thumb img {
          transform: scale(1.05);
        }
        .video-thumb {
          position: relative;
          overflow: hidden;
          aspect-ratio: 16/9;
          background: #000;
        }
        .video-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .play-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .video-card:hover .play-overlay {
          opacity: 1;
        }
        .play-icon-large {
          font-size: 48px;
          color: white;
          text-shadow: 0 2px 8px rgba(0,0,0,0.5);
        }
        .duration-badge {
          position: absolute;
          bottom: 8px;
          right: 8px;
          background: rgba(0,0,0,0.75);
          color: white;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
        }
        
        /* List View Styles - Same as Parents */
        .list-table {
          background: #0f1117;
          border-radius: 16px;
          border: 1px solid #1a1f2e;
          overflow: hidden;
        }
        .list-row {
          display: grid;
          grid-template-columns: 48px 1.5fr 1fr 0.6fr 0.7fr 0.5fr 0.3fr;
          align-items: center;
          gap: 16px;
          padding: 14px 20px;
          border-bottom: 1px solid #1a1f2e;
          transition: background 0.2s ease;
          cursor: pointer;
        }
        .list-row:hover {
          background: rgba(225, 48, 108, 0.06);
        }
        .header-row {
          background: #0f121c;
          border-bottom: 1px solid #252b3d;
          color: #6b7280;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.3px;
          text-transform: uppercase;
          cursor: default;
        }
        .header-row:hover {
          background: #0f121c;
        }
        .thumb-small {
          width: 48px;
          height: 27px;
          border-radius: 6px;
          overflow: hidden;
          background: #000;
          flex-shrink: 0;
          position: relative;
        }
        .thumb-small img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .title-text {
          font-weight: 500;
          color: #f1f5f9;
          font-size: 14px;
        }
        .uploader-text {
          color: #6b7280;
          font-size: 12px;
        }
        .stat-number {
          color: #e2e8f0;
          font-weight: 500;
          font-size: 14px;
        }
        .status-badge {
          padding: 4px 10px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 500;
          width: fit-content;
          text-transform: capitalize;
        }
        .status-active {
          background: rgba(52, 211, 153, 0.12);
          color: #34d399;
          border: 1px solid rgba(52, 211, 153, 0.2);
        }
        .status-inactive {
          background: rgba(107, 114, 128, 0.12);
          color: #6b7280;
          border: 1px solid rgba(107, 114, 128, 0.2);
        }
        
        .grid-view {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }
        
        .view-toggle-btn {
          background: #0f1117;
          border: 1px solid #1e2535;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #9ca3af;
        }
        .view-toggle-btn:hover {
          border-color: #e1306c;
          color: #e1306c;
        }
        
        /* Scrollable Content */
        .scrollable-content {
          flex: 1;
          overflow-y: auto;
          padding: 0 24px 24px 24px;
        }
        .scrollable-content::-webkit-scrollbar {
          width: 6px;
        }
        .scrollable-content::-webkit-scrollbar-track {
          background: #0f1117;
          border-radius: 3px;
        }
        .scrollable-content::-webkit-scrollbar-thumb {
          background: #1e2535;
          border-radius: 3px;
        }
        .scrollable-content::-webkit-scrollbar-thumb:hover {
          background: #e1306c;
        }
        
        /* Fixed Header */
        .fixed-header {
          flex-shrink: 0;
          background: #0a0e17;
          border-bottom: 1px solid #1a1f2e;
          padding: 20px 24px 0 24px;
        }
        
        @media (max-width: 900px) {
          .list-row {
            grid-template-columns: 48px 1.2fr 1fr 0.5fr 0.6fr 0.4fr 0.3fr;
            gap: 12px;
            padding: 12px 16px;
          }
        }
        @media (max-width: 700px) {
          .list-row {
            grid-template-columns: 48px 1.5fr 1fr;
            gap: 12px;
          }
          .hide-mobile {
            display: none;
          }
        }
        @media (max-width: 640px) {
          .grid-view {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}

      {/* Fixed Header Section */}
      <div className="fixed-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontSize: "20px", fontWeight: "600", color: "#f1f5f9", letterSpacing: "-0.2px", margin: 0 }}>Video Library</h1>
            <p style={{ fontSize: "13px", color: "#4b5563", marginTop: "4px" }}>{data.length} videos available</p>
          </div>
          
          <button className="view-toggle-btn" onClick={() => setIsGridView(!isGridView)}>
            {isGridView ? (
              <>☰ Switch to List View</>
            ) : (
              <>⊞ Switch to Grid View</>
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "12px",
          background: "#0f1117",
          border: "1px solid #252b3d",
          borderRadius: "12px",
          padding: "10px 18px",
          marginBottom: "20px"
        }}>
          <span style={{ color: "#4b5563", fontSize: "16px" }}>🔍</span>
          <input
            type="text"
            placeholder="Search by title or uploader..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#e2e8f0",
              fontSize: "14px",
              flex: 1,
              fontFamily: "inherit"
            }}
          />
          {search && (
            <button 
              onClick={() => setSearch("")}
              style={{
                background: "none",
                border: "none",
                color: "#4b5563",
                cursor: "pointer",
                fontSize: "16px",
                padding: "4px"
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Content Section */}
      <div className="scrollable-content">
        {data.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#4b5563" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <div style={{ fontSize: "14px" }}>No videos found matching "{search}"</div>
          </div>
        ) : isGridView ? (
          /* GRID VIEW */
          <div className="grid-view">
            {data.map((v) => (
              <div key={v.id} className="video-card" onClick={() => setPlaying(v)}>
                <div className="video-thumb">
                  <img src={v.thumb} alt={v.title} />
                  <div className="play-overlay">
                    <div className="play-icon-large">▶️</div>
                  </div>
                  <div className="duration-badge">{v.duration}</div>
                </div>
                <div style={{ padding: "12px" }}>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: "#f1f5f9", marginBottom: "6px" }}>
                    {v.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "8px" }}>
                    {v.by} · {v.date}
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: "12px" }}>
                      <span style={{ fontSize: "12px", color: "#e1306c" }}>❤️ {v.likes}</span>
                      <span style={{ fontSize: "12px", color: "#6fa8f5" }}>💬 {v.comments}</span>
                    </div>
                    <span style={{
                      padding: "2px 8px", borderRadius: "99px", fontSize: "10px",
                      background: v.status === "active" ? "rgba(52,211,153,0.1)" : "rgba(107,114,128,0.1)",
                      color: v.status === "active" ? "#34d399" : "#6b7280"
                    }}>
                      {v.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* LIST VIEW - New Design (Same as Parents) */
          <div className="list-table">
            <div className="list-row header-row">
              <div></div>
              <div>TITLE</div>
              <div>UPLOADER</div>
              <div className="hide-mobile">LIKES</div>
              <div className="hide-mobile">COMMENTS</div>
              <div className="hide-mobile">DURATION</div>
              <div></div>
            </div>

            {data.map((v) => (
              <div key={v.id} className="list-row" onClick={() => setPlaying(v)}>
                <div className="thumb-small">
                  <img src={v.thumb} alt={v.title} />
                </div>
                <div className="title-text">{v.title}</div>
                <div className="uploader-text">{v.by}</div>
                <div className="stat-number hide-mobile">{v.likes}</div>
                <div className="stat-number hide-mobile">{v.comments}</div>
                <div className="stat-number hide-mobile">{v.duration}</div>
                <div style={{ color: "#374151", fontSize: "14px" }}>›</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Videos