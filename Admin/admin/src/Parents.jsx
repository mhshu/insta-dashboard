import { useEffect, useState } from "react"
import axios from "axios"

const dummy = [
  { id:1, name:"Rahul Sharma", email:"rahul@gmail.com", phone:"9876543210", videos:12, followers:1200, status:"active", joined:"2 Apr 2026",
    avatar: "https://picsum.photos/seed/rahul/200/200",
    posts:[
      { id:1, type:"image", url:"https://picsum.photos/seed/rahul1/400/400", caption:"Beautiful day! ☀️", likes:34, comments:5, time:"2 Apr 2026" },
      { id:2, type:"image", url:"https://picsum.photos/seed/rahul2/400/400", caption:"Evening vibes 🌆", likes:21, comments:3, time:"1 Apr 2026" },
      { id:3, type:"image", url:"https://picsum.photos/seed/rahul3/400/400", caption:"Family time ❤️", likes:67, comments:12, time:"30 Mar 2026" },
    ]
  },
  { id:2, name:"Priya Singh", email:"priya@gmail.com", phone:"9812345678", videos:5, followers:870, status:"active", joined:"1 Apr 2026",
    avatar: "https://picsum.photos/seed/priya/200/200",
    posts:[
      { id:1, type:"image", url:"https://picsum.photos/seed/priya1/400/400", caption:"Foodie moment 🍕", likes:45, comments:8, time:"1 Apr 2026" },
      { id:2, type:"image", url:"https://picsum.photos/seed/priya2/400/400", caption:"Weekend fun!", likes:29, comments:4, time:"30 Mar 2026" },
    ]
  },
  { id:3, name:"Arjun Mehta", email:"arjun@gmail.com", phone:"9834567890", videos:18, followers:3400, status:"active", joined:"31 Mar 2026",
    avatar: "https://picsum.photos/seed/arjun/200/200",
    posts:[
      { id:1, type:"image", url:"https://picsum.photos/seed/arjun1/400/400", caption:"Travel diaries 🌍", likes:120, comments:22, time:"31 Mar 2026" },
      { id:2, type:"image", url:"https://picsum.photos/seed/arjun2/400/400", caption:"Mountain vibes 🏔️", likes:98, comments:15, time:"29 Mar 2026" },
      { id:3, type:"image", url:"https://picsum.photos/seed/arjun3/400/400", caption:"City life 🏙️", likes:75, comments:10, time:"28 Mar 2026" },
      { id:4, type:"image", url:"https://picsum.photos/seed/arjun4/400/400", caption:"Sunset goals 🌅", likes:143, comments:31, time:"27 Mar 2026" },
    ]
  },
  { id:4, name:"Sneha Patel", email:"sneha@gmail.com", phone:"9845678901", videos:2, followers:210, status:"inactive", joined:"30 Mar 2026",
    avatar: "https://picsum.photos/seed/sneha/200/200",
    posts:[
      { id:1, type:"image", url:"https://picsum.photos/seed/sneha1/400/400", caption:"First post! 🎉", likes:10, comments:2, time:"30 Mar 2026" },
    ]
  },
  { id:5, name:"Vikram Das", email:"vikram@gmail.com", phone:"9856789012", videos:9, followers:2100, status:"active", joined:"29 Mar 2026",
    avatar: "https://picsum.photos/seed/vikram/200/200",
    posts:[
      { id:1, type:"image", url:"https://picsum.photos/seed/vikram1/400/400", caption:"Gym grind 💪", likes:88, comments:14, time:"29 Mar 2026" },
      { id:2, type:"image", url:"https://picsum.photos/seed/vikram2/400/400", caption:"Morning run 🏃", likes:54, comments:7, time:"28 Mar 2026" },
      { id:3, type:"image", url:"https://picsum.photos/seed/vikram3/400/400", caption:"Healthy eating 🥗", likes:42, comments:5, time:"27 Mar 2026" },
    ]
  },
  { id:6, name:"Ananya Roy", email:"ananya@gmail.com", phone:"9867890123", videos:7, followers:980, status:"active", joined:"28 Mar 2026",
    avatar: "https://picsum.photos/seed/ananya/200/200",
    posts:[
      { id:1, type:"image", url:"https://picsum.photos/seed/ananya1/400/400", caption:"Art & soul 🎨", likes:63, comments:9, time:"28 Mar 2026" },
      { id:2, type:"image", url:"https://picsum.photos/seed/ananya2/400/400", caption:"Coffee & books ☕", likes:47, comments:6, time:"27 Mar 2026" },
    ]
  },
]

function getInitials(name) {
  return name.split(" ").map(n => n[0]).join("").toUpperCase()
}

/* ─── Create Post Modal ─── */
function CreatePostModal({ user, onClose, onPost }) {
  const [caption, setCaption] = useState("")
  const [preview, setPreview] = useState(null)
  const [posting, setPosting] = useState(false)

  const handleFile = (e) => {
    const f = e.target.files[0]
    if (!f) return
    setPreview(URL.createObjectURL(f))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const f = e.dataTransfer.files[0]
    if (!f) return
    setPreview(URL.createObjectURL(f))
  }

  const handleSubmit = async () => {
    if (!preview) return
    setPosting(true)
    await new Promise(r => setTimeout(r, 900))
    onPost({
      id: Date.now(), type:"image", url: preview, caption,
      likes:0, comments:0,
      time: new Date().toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })
    })
    setPosting(false)
    onClose()
  }

  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:3000,
      background:"rgba(0,0,0,0.88)", backdropFilter:"blur(10px)",
      display:"flex", alignItems:"center", justifyContent:"center", padding:"20px"
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        width:"100%", maxWidth:"460px",
        background:"#0d1117", border:"1px solid #1e2535",
        borderRadius:"18px", overflow:"hidden", animation:"slideUp 0.22s ease"
      }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 20px", borderBottom:"1px solid #1e2535" }}>
          <div style={{ fontSize:"14px", fontWeight:"600", color:"#f1f5f9" }}>New Post</div>
          <button onClick={onClose} style={{ background:"none", border:"none", color:"#6b7280", cursor:"pointer", fontSize:"22px", lineHeight:1 }}>×</button>
        </div>

        <div style={{ padding:"20px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
            <div style={{
              width:"36px", height:"36px", borderRadius:"50%", flexShrink:0,
              background:"linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:"12px", fontWeight:"700", color:"#fff"
            }}>{getInitials(user.name)}</div>
            <div>
              <div style={{ fontSize:"13px", fontWeight:"600", color:"#f1f5f9" }}>{user.name}</div>
              <div style={{ fontSize:"11px", color:"#4b5563" }}>New post</div>
            </div>
          </div>

          {!preview ? (
            <label onDrop={handleDrop} onDragOver={e=>e.preventDefault()} style={{
              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
              border:"2px dashed #1e2535", borderRadius:"12px", padding:"44px 20px",
              cursor:"pointer", marginBottom:"14px", background:"#0a0e17"
            }}>
              <input type="file" accept="image/*,video/*" onChange={handleFile} style={{ display:"none" }} />
              <div style={{ fontSize:"38px", marginBottom:"10px" }}>📸</div>
              <div style={{ fontSize:"13px", color:"#6b7280" }}>Photo ya Video drag karo</div>
              <div style={{ fontSize:"11px", color:"#374151", marginTop:"4px" }}>ya click karke select karo</div>
            </label>
          ) : (
            <div style={{ position:"relative", marginBottom:"14px", borderRadius:"12px", overflow:"hidden" }}>
              <img src={preview} alt="" style={{ width:"100%", maxHeight:"260px", objectFit:"cover", display:"block" }} />
              <button onClick={()=>setPreview(null)} style={{
                position:"absolute", top:"8px", right:"8px",
                background:"rgba(0,0,0,0.7)", border:"none", color:"#fff",
                borderRadius:"50%", width:"28px", height:"28px", cursor:"pointer", fontSize:"15px"
              }}>×</button>
            </div>
          )}

          <textarea
            value={caption}
            onChange={e=>setCaption(e.target.value)}
            placeholder="Caption likho..."
            rows={3}
            style={{
              width:"100%", background:"#0a0e17", border:"1px solid #1e2535",
              borderRadius:"10px", padding:"10px 12px", color:"#e2e8f0",
              fontSize:"13px", resize:"none", outline:"none", fontFamily:"sans-serif",
              boxSizing:"border-box", marginBottom:"14px"
            }}
          />

          <button onClick={handleSubmit} disabled={!preview || posting} style={{
            width:"100%", padding:"12px",
            background: preview ? "linear-gradient(135deg,#e1306c,#833ab4)" : "#1e2535",
            color: preview ? "#fff" : "#4b5563",
            border:"none", borderRadius:"10px", fontSize:"13px",
            fontWeight:"600", cursor: preview ? "pointer" : "not-allowed",
            opacity: posting ? 0.7 : 1, transition:"opacity 0.2s"
          }}>
            {posting ? "Posting..." : "✨ Post Karo"}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Full Screen Profile ─── */
function ProfilePage({ user: initialUser, onClose }) {
  const [user, setUser] = useState(initialUser)
  const [activePost, setActivePost] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [tab, setTab] = useState("posts")

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = "" }
  }, [])

  const handleNewPost = (post) => {
    setUser(prev => ({ ...prev, posts: [post, ...(prev.posts || [])] }))
  }

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:1000,
      background:"#080c14", display:"flex", flexDirection:"column",
      animation:"fadeIn 0.2s ease", overflowY:"auto"
    }}>
      <style>{`
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .post-thumb { cursor:pointer; overflow:hidden; position:relative; aspect-ratio:1; background:#111827; border-radius:4px; }
        .post-thumb img { width:100%; height:100%; object-fit:cover; transition:transform 0.3s; display:block; }
        .post-thumb:hover img { transform:scale(1.06); }
        .ov { position:absolute; inset:0; background:rgba(0,0,0,0.52); opacity:0; display:flex; align-items:center; justify-content:center; gap:14px; transition:opacity 0.22s; }
        .post-thumb:hover .ov { opacity:1; }
        .back-btn:hover { background:rgba(255,255,255,0.08) !important; }
        .new-post-btn:hover { opacity:0.85; }
        .tab-btn { background:none; border:none; cursor:pointer; padding:11px 0; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase; transition:color 0.2s; }
      `}</style>

      <div style={{
        display:"flex", alignItems:"center", gap:"12px",
        padding:"14px 28px", borderBottom:"1px solid #1a2035", flexShrink:0,
        background:"rgba(8,12,20,0.97)", position:"sticky", top:0, zIndex:10
      }}>
        <button className="back-btn" onClick={onClose} style={{
          background:"rgba(255,255,255,0.05)", border:"1px solid #1e2535",
          borderRadius:"8px", color:"#9ca3af", cursor:"pointer",
          padding:"7px 14px", fontSize:"12px", display:"flex", alignItems:"center", gap:"6px",
          transition:"background 0.2s"
        }}>← Back</button>
        <span style={{ fontSize:"12px", color:"#374151" }}>Parents /</span>
        <span style={{ fontSize:"13px", color:"#e2e8f0", fontWeight:"500" }}>{user.name}</span>
      </div>

      <div style={{
        background:"linear-gradient(180deg,#150c22 0%,#080c14 100%)",
        borderBottom:"1px solid #1a2035", padding:"40px 36px 0"
      }}>
        <div style={{ maxWidth:"980px", margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", gap:"28px", marginBottom:"28px", flexWrap:"wrap" }}>
            <div style={{
              width:"100px", height:"100px", borderRadius:"50%", flexShrink:0,
              background:"linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:"32px", fontWeight:"700", color:"#fff",
              boxShadow:"0 0 0 4px #080c14, 0 0 0 7px rgba(225,48,108,0.3)"
            }}>{getInitials(user.name)}</div>

            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:"10px", flexWrap:"wrap" }}>
                <h1 style={{ fontSize:"24px", fontWeight:"700", color:"#f8fafc", margin:0 }}>{user.name}</h1>
                <span style={{
                  padding:"3px 10px", borderRadius:"99px", fontSize:"11px", fontWeight:"500",
                  background: user.status==="active" ? "rgba(52,211,153,0.12)" : "rgba(107,114,128,0.12)",
                  color: user.status==="active" ? "#34d399" : "#6b7280",
                  border:`1px solid ${user.status==="active" ? "rgba(52,211,153,0.25)" : "rgba(107,114,128,0.25)"}`
                }}>{user.status}</span>
              </div>
              <div style={{ fontSize:"13px", color:"#4b5563", marginTop:"6px" }}>{user.email} · {user.phone}</div>
              <div style={{ fontSize:"12px", color:"#374151", marginTop:"3px" }}>Joined {user.joined}</div>
            </div>

            <button className="new-post-btn" onClick={()=>setShowCreate(true)} style={{
              background:"linear-gradient(135deg,#e1306c,#833ab4)",
              border:"none", borderRadius:"10px", color:"#fff",
              padding:"11px 20px", fontSize:"13px", fontWeight:"600",
              cursor:"pointer", display:"flex", alignItems:"center", gap:"8px",
              transition:"opacity 0.2s", flexShrink:0
            }}>
              <span style={{ fontSize:"18px", lineHeight:1 }}>+</span> New Post
            </button>
          </div>

          <div style={{ display:"flex", gap:"40px", paddingBottom:"22px" }}>
            {[
              { label:"Posts", val: user.posts?.length || 0 },
              { label:"Videos", val: user.videos },
              { label:"Followers", val: user.followers?.toLocaleString() },
            ].map((s,i)=>(
              <div key={i}>
                <div style={{ fontSize:"22px", fontWeight:"700", color:"#f1f5f9" }}>{s.val}</div>
                <div style={{ fontSize:"11px", color:"#4b5563", marginTop:"2px" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"flex", gap:"28px", borderTop:"1px solid #1a2035" }}>
            {[{id:"posts",label:"Posts"},{id:"videos",label:"Videos"}].map(t=>(
              <button key={t.id} className="tab-btn" onClick={()=>setTab(t.id)} style={{
                color: tab===t.id ? "#e1306c" : "#4b5563",
                borderBottom: tab===t.id ? "2px solid #e1306c" : "2px solid transparent",
                marginBottom:"-1px"
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:"980px", margin:"0 auto", padding:"28px 36px", width:"100%", boxSizing:"border-box" }}>
        {tab === "posts" && (
          user.posts && user.posts.length > 0 ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"4px" }}>
              {user.posts.map(post=>(
                <div key={post.id} className="post-thumb" onClick={()=>setActivePost(post)}>
                  <img src={post.url} alt="" />
                  <div className="ov">
                    <span style={{ color:"#fff", fontSize:"13px", fontWeight:"700" }}>❤️ {post.likes}</span>
                    <span style={{ color:"#fff", fontSize:"13px", fontWeight:"700" }}>💬 {post.comments}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign:"center", padding:"80px 20px", color:"#374151" }}>
              <div style={{ fontSize:"52px", marginBottom:"14px" }}>📭</div>
              <div style={{ fontSize:"14px", marginBottom:"16px" }}>Koi post nahi hai abhi</div>
              <button onClick={()=>setShowCreate(true)} style={{
                background:"linear-gradient(135deg,#e1306c,#833ab4)",
                border:"none", borderRadius:"10px", color:"#fff",
                padding:"10px 20px", fontSize:"13px", fontWeight:"600", cursor:"pointer"
              }}>✨ Pehli Post Karo</button>
            </div>
          )
        )}

        {tab === "videos" && (
          <div style={{ textAlign:"center", padding:"80px 20px", color:"#374151" }}>
            <div style={{ fontSize:"52px", marginBottom:"14px" }}>🎬</div>
            <div style={{ fontSize:"14px" }}>Videos yahan dikhenge</div>
          </div>
        )}
      </div>

      {activePost && (
        <div onClick={()=>setActivePost(null)} style={{
          position:"fixed", inset:0, zIndex:2000,
          background:"rgba(0,0,0,0.92)", display:"flex",
          alignItems:"center", justifyContent:"center", padding:"20px"
        }}>
          <div onClick={e=>e.stopPropagation()} style={{
            display:"flex", maxWidth:"860px", width:"100%",
            background:"#0d1117", borderRadius:"16px", overflow:"hidden",
            border:"1px solid #1e2535", maxHeight:"88vh"
          }}>
            <img src={activePost.url} alt="" style={{ width:"55%", objectFit:"cover", display:"block" }} />
            <div style={{ flex:1, padding:"24px", display:"flex", flexDirection:"column" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"20px" }}>
                <div style={{
                  width:"36px", height:"36px", borderRadius:"50%",
                  background:"linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:"12px", fontWeight:"700", color:"#fff"
                }}>{getInitials(user.name)}</div>
                <div>
                  <div style={{ fontSize:"13px", fontWeight:"600", color:"#f1f5f9" }}>{user.name}</div>
                  <div style={{ fontSize:"11px", color:"#4b5563" }}>{activePost.time}</div>
                </div>
                <button onClick={()=>setActivePost(null)} style={{ marginLeft:"auto", background:"none", border:"none", color:"#6b7280", cursor:"pointer", fontSize:"22px" }}>×</button>
              </div>
              <p style={{ fontSize:"13px", color:"#d1d5db", lineHeight:"1.7", flex:1 }}>{activePost.caption || "No caption"}</p>
              <div style={{ display:"flex", gap:"20px", paddingTop:"16px", borderTop:"1px solid #1e2535" }}>
                <span style={{ fontSize:"14px", color:"#e1306c" }}>❤️ {activePost.likes}</span>
                <span style={{ fontSize:"14px", color:"#6b7280" }}>💬 {activePost.comments}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCreate && <CreatePostModal user={user} onClose={()=>setShowCreate(false)} onPost={handleNewPost} />}
    </div>
  )
}

/* ─── Main Parents Component (with Scroll) ─── */
function Parents() {
  const [parents, setParents] = useState([])
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState(null)
  const [isGridView, setIsGridView] = useState(true)

  useEffect(() => {
    axios.get("http://localhost:5000/admin/users")
      .then(res => {
        const formatted = res.data.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: u.phone,
          videos: u.videos || 0,
          followers: u.followers || 0,
          status: u.status || "active",
          joined: u.joined || new Date().toLocaleDateString(),
          posts: u.posts || [],
          avatar: u.avatar || `https://picsum.photos/seed/${u.id}/200/200`
        }))
        setParents(formatted)
      })
      .catch(err => {
        console.log(err)
        setParents(dummy)
      })
  }, [])

  const data = (parents.length > 0 ? parents : dummy).filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  )

  if (selected) return <ProfilePage user={selected} onClose={() => setSelected(null)} />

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
        .parent-card {
          cursor: pointer;
          transition: all 0.3s ease;
          background: #0f1117;
          border: 1px solid #1e2535;
          border-radius: 12px;
          overflow: hidden;
        }
        .parent-card:hover {
          transform: translateY(-4px);
          border-color: #e1306c;
          box-shadow: 0 8px 24px rgba(225,48,108,0.12);
        }
        .parent-card:hover .parent-avatar img {
          transform: scale(1.05);
        }
        .parent-avatar {
          position: relative;
          overflow: hidden;
          aspect-ratio: 1;
          background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
        }
        .parent-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .avatar-initials {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          font-weight: 700;
          color: #fff;
          background: rgba(0,0,0,0.3);
        }
        
        /* List View Styles */
        .list-table {
          background: #0f1117;
          border-radius: 16px;
          border: 1px solid #1a1f2e;
          overflow: hidden;
        }
        .list-row {
          display: grid;
          grid-template-columns: 48px 1.5fr 1fr 0.7fr 0.9fr 0.7fr 0.3fr;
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
        .avatar-small {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 13px;
          color: white;
          flex-shrink: 0;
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
        .name-text {
          font-weight: 500;
          color: #f1f5f9;
          font-size: 14px;
        }
        .email-text {
          color: #6b7280;
          font-size: 12px;
        }
        .stat-number {
          color: #e2e8f0;
          font-weight: 500;
          font-size: 14px;
        }
        .grid-view {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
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
            grid-template-columns: 40px 1.2fr 1fr 0.6fr 0.8fr 0.6fr 0.3fr;
            gap: 12px;
            padding: 12px 16px;
          }
        }
        @media (max-width: 700px) {
          .list-row {
            grid-template-columns: 40px 1.5fr 1fr;
            gap: 12px;
          }
          .hide-mobile {
            display: none;
          }
        }
      `}</style>

      {/* Fixed Header Section */}
      <div className="fixed-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontSize: "20px", fontWeight: "600", color: "#f1f5f9", letterSpacing: "-0.2px" }}>Parents Directory</h1>
            <p style={{ fontSize: "13px", color: "#4b5563", marginTop: "4px" }}>{data.length} parents registered</p>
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
            placeholder="Search by name or email.."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>👨‍👩‍👧</div>
            <div style={{ fontSize: "14px" }}>No parents found matching "{search}"</div>
          </div>
        ) : isGridView ? (
          /* GRID VIEW */
          <div className="grid-view">
            {data.map((parent) => (
              <div key={parent.id} className="parent-card" onClick={() => setSelected(parent)}>
                <div className="parent-avatar">
                  <img src={parent.avatar || `https://picsum.photos/seed/${parent.id}/200/200`} alt={parent.name} />
                  <div className="avatar-initials">{getInitials(parent.name)}</div>
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{ fontSize: "16px", fontWeight: "600", color: "#f1f5f9", marginBottom: "4px" }}>
                    {parent.name}
                  </div>
                  <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "8px" }}>
                    {parent.email}
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "space-between", marginTop: "8px" }}>
                    <div style={{ display: "flex", gap: "12px" }}>
                      <span style={{ fontSize: "11px", color: "#e1306c" }}>📹 {parent.videos}</span>
                      <span style={{ fontSize: "11px", color: "#6fa8f5" }}>👥 {parent.followers?.toLocaleString()}</span>
                    </div>
                    <span style={{
                      padding: "2px 8px", borderRadius: "99px", fontSize: "10px",
                      background: parent.status === "active" ? "rgba(52,211,153,0.1)" : "rgba(107,114,128,0.1)",
                      color: parent.status === "active" ? "#34d399" : "#6b7280"
                    }}>
                      {parent.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* LIST VIEW - New Design */
          <div className="list-table">
            <div className="list-row header-row">
              <div></div>
              <div>NAME</div>
              <div>EMAIL</div>
              <div className="hide-mobile">VIDEOS</div>
              <div className="hide-mobile">FOLLOWERS</div>
              <div className="hide-mobile">STATUS</div>
              <div></div>
            </div>

            {data.map((parent) => (
              <div key={parent.id} className="list-row" onClick={() => setSelected(parent)}>
                <div className="avatar-small">{getInitials(parent.name)}</div>
                <div className="name-text">{parent.name}</div>
                <div className="email-text">{parent.email}</div>
                <div className="stat-number hide-mobile">{parent.videos}</div>
                <div className="stat-number hide-mobile">{parent.followers?.toLocaleString()}</div>
                <div className="hide-mobile">
                  <span className={`status-badge ${parent.status === "active" ? "status-active" : "status-inactive"}`}>
                    {parent.status}
                  </span>
                </div>
                <div style={{ color: "#374151", fontSize: "14px" }}>›</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Parents