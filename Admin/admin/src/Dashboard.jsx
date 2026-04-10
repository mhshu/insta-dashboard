import { useEffect, useRef, useState } from "react"
import {useNavigate} from "react-router-dom"
import axios from "axios"
import { Chart, registerables } from "chart.js"
Chart.register(...registerables)

function Dashboard() {
  const [stats, setStats] = useState({ users: 0, posts: 0, likes: 0, comments: 0 })
  const [users, setUsers] = useState([])
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const lineRef = useRef(null)
  const barRef = useRef(null)
  const lineChart = useRef(null)
  const barChart = useRef(null)
  const[time,setTime]=useState()
  useEffect(() => {
    axios.get("http://localhost:5000/admin/stats").then(res => setStats(res.data)).catch(() => {})
    axios.get("http://localhost:5000/admin/users").then(res => setUsers(res.data)).catch(() => {})
  }, [])

  useEffect(() => {
    if (lineChart.current) lineChart.current.destroy()
    if (barChart.current) barChart.current.destroy()

    lineChart.current = new Chart(lineRef.current, {
      type: "line",
      data: {
        labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
        datasets: [
          { label: "Likes", data: [320,480,410,590,700,640,820], borderColor: "#e1306c", backgroundColor: "rgba(225,48,108,0.08)", tension: 0.4, fill: true, pointBackgroundColor: "#e1306c", pointRadius: 3, borderWidth: 2 },
          { label: "Comments", data: [80,120,95,160,200,175,230], borderColor: "#6fa8f5", backgroundColor: "rgba(111,168,245,0.06)", tension: 0.4, fill: true, pointBackgroundColor: "#6fa8f5", pointRadius: 3, borderWidth: 2 },
          { label: "Posts", data: [12,18,14,22,28,20,35], borderColor: "#34d399", backgroundColor: "rgba(52,211,153,0.06)", tension: 0.4, fill: true, pointBackgroundColor: "#34d399", pointRadius: 3, borderWidth: 2 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: "#4b5563" }, grid: { color: "rgba(255,255,255,0.03)" } }, y: { ticks: { color: "#4b5563" }, grid: { color: "rgba(255,255,255,0.03)" } } } }
    })

    barChart.current = new Chart(barRef.current, {
      type: "bar",
      data: {
        labels: ["Oct","Nov","Dec","Jan","Feb","Mar","Apr"],
        datasets: [
          { label: "Users", data: [28,42,55,38,65,80,95], backgroundColor: "rgba(167,139,250,0.7)", borderRadius: 5 },
          { label: "Posts", data: [120,180,240,160,290,340,410], backgroundColor: "rgba(52,211,153,0.7)", borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: "#4b5563" }, grid: { display: false } }, y: { ticks: { color: "#4b5563" }, grid: { color: "rgba(255,255,255,0.03)" } } } }
    })

    const timer=new Date();
    const hour = timer.getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"
    setTime(greeting)
  }, [])

  const cardStyle = (bg, border) => ({ borderRadius: "14px", padding: "20px", background: bg, border: `1px solid ${border}`, position: "relative", overflow: "hidden" })
  const boxStyle = { background: "#161b27", border: "1px solid #1e2535", borderRadius: "12px", padding: "18px" }

  return (
    <div>
      {/* Topbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "18px", fontWeight: "500" }}>{time}, Admin 👋</h1>
          <p style={{ fontSize: "12px", color: "#4b5563", marginTop: "2px" }}>Here's what's happening today</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          
            <div  style={{ width: "34px", height: "34px", background: "#1e2535", border: "1px solid #2a3347", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} onClick={() => setNotifOpen(!notifOpen)}>🔔</div>
            <div  style={{ width: "34px", height: "34px", background: "#1e2535", border: "1px solid #2a3347", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} onClick={() => navigate("/admin/settings")}>⚙️</div>
          
        </div>
        {notifOpen && (
                <div style={{
                  position: "absolute", right: 0, top: "44px", width: "280px",
                  background: "#0d1117", border: "1px solid #1e2535", borderRadius: "12px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)", overflow: "hidden",
                  animation: "fadeUp 0.15s ease", zIndex: 100
                }}>
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid #1e2535", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#f1f5f9" }}>Notifications</span>
                    <span style={{ fontSize: "10px", color: "#e1306c", cursor: "pointer" }}>Mark all read</span>
                  </div>
                  {[
                    { msg: "Rahul ne naya post upload kiya", time: "2m ago", dot: "#34d399" },
                    { msg: "Arjun ka video viral ho raha hai", time: "15m ago", dot: "#e1306c" },
                    { msg: "5 naye users join hue", time: "1h ago", dot: "#6fa8f5" },
                  ].map((n, i) => (
                    <div key={i} style={{
                      padding: "12px 16px", borderBottom: i < 2 ? "1px solid #0f1117" : "none",
                      display: "flex", gap: "10px", alignItems: "flex-start",
                      cursor: "pointer", transition: "background 0.15s"
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: n.dot, flexShrink: 0, marginTop: "5px" }} />
                      <div>
                        <div style={{ fontSize: "12px", color: "#d1d5db" }}>{n.msg}</div>
                        <div style={{ fontSize: "10px", color: "#374151", marginTop: "2px" }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
      </div>

      {/* Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "24px" }}>
        <div style={cardStyle("#0a2e23","#0f4a38")}>
          <div style={{ fontSize: "10px", color: "#34d399", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "10px" }}>Total Users</div>
          <div style={{ fontSize: "34px", fontWeight: "500", color: "#fff" }}>{stats.users || 248}</div>
          <div style={{ fontSize: "11px", color: "#059669", marginTop: "7px" }}>↑ +12 this week</div>
          
        </div>
        <div style={cardStyle("#1a1040","#2a1a60")}>
          <div style={{ fontSize: "10px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "10px" }}>Total Posts</div>
          <div style={{ fontSize: "34px", fontWeight: "500", color: "#fff" }}>{stats.posts?.toLocaleString() || "1,340"}</div>
          <div style={{ fontSize: "11px", color: "#7c3aed", marginTop: "7px" }}>↑ +58 this week</div>
          
        </div>
        <div style={cardStyle("#2a0a1a","#4a1030")}>
          <div style={{ fontSize: "10px", color: "#f472b6", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "10px" }}>Likes & Comments</div>
          <div style={{ display: "flex", gap: "0", marginTop: "10px" }}>
            <div style={{ flex: 1, paddingRight: "12px" }}>
              <div style={{ fontSize: "22px", fontWeight: "500", color: "#fff" }}>{stats.likes || "9.2K"}</div>
              <div style={{ fontSize: "10px", color: "#be185d", textTransform: "uppercase", marginTop: "2px" }}>Likes</div>
            </div>
            <div style={{ flex: 1, paddingLeft: "12px", borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize: "22px", fontWeight: "500", color: "#fff" }}>{stats.comments || "3.4K"}</div>
              <div style={{ fontSize: "10px", color: "#be185d", textTransform: "uppercase", marginTop: "2px" }}>Comments</div>
            </div>
          </div>
          <div style={{ fontSize: "11px", color: "#be185d", marginTop: "10px" }}>↑ +320 likes today</div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
        <div style={boxStyle}>
          <div style={{ fontSize: "13px", fontWeight: "500", marginBottom: "3px" }}>Weekly Activity</div>
          <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "10px" }}>Likes, comments aur posts</div>
          <div style={{ display: "flex", gap: "12px", marginBottom: "10px" }}>
            {[["#e1306c","Likes"],["#6fa8f5","Comments"],["#34d399","Posts"]].map(([c,l]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "#9ca3af" }}>
                <div style={{ width: "9px", height: "9px", borderRadius: "2px", background: c }}></div>{l}
              </div>
            ))}
          </div>
          <div style={{ position: "relative", height: "190px" }}><canvas ref={lineRef}></canvas></div>
        </div>
        <div style={boxStyle}>
          <div style={{ fontSize: "13px", fontWeight: "500", marginBottom: "3px" }}>Monthly Growth</div>
          <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "10px" }}>Users aur posts monthly</div>
          <div style={{ display: "flex", gap: "12px", marginBottom: "10px" }}>
            {[["rgba(167,139,250,0.7)","Users"],["rgba(52,211,153,0.7)","Posts"]].map(([c,l]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "#9ca3af" }}>
                <div style={{ width: "9px", height: "9px", borderRadius: "2px", background: c }}></div>{l}
              </div>
            ))}
          </div>
          <div style={{ position: "relative", height: "190px" }}><canvas ref={barRef}></canvas></div>
        </div>
      </div>

      {/* Users Table */}
      <div style={boxStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
          <div style={{ fontSize: "13px", fontWeight: "500" }}>Recent Users</div>
          <div style={{ background: "rgba(225,48,108,0.12)", color: "#e1306c", fontSize: "11px", padding: "3px 10px", borderRadius: "99px" }}>Live</div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>{["Name","Email","Posts","Likes","Status","Joined"].map(h => (
              <th key={h} style={{ fontSize: "10px", color: "#4b5563", textAlign: "left", padding: "8px 10px", borderBottom: "1px solid #1e2535", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {users.length > 0 ? users.map((u, i) => (
              <tr key={i}>
                <td style={{ padding: "10px", fontSize: "12px", color: "#d1d5db", borderBottom: "1px solid #0f1117" }}>{u.name}</td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#6b7280", borderBottom: "1px solid #0f1117" }}>{u.email}</td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#d1d5db", borderBottom: "1px solid #0f1117" }}>{u.posts}</td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#f472b6", borderBottom: "1px solid #0f1117" }}>{u.likes}</td>
                <td style={{ padding: "10px", fontSize: "12px", borderBottom: "1px solid #0f1117" }}>
                  <span style={{ padding: "3px 9px", borderRadius: "99px", fontSize: "11px", background: u.status === "active" ? "rgba(52,211,153,0.1)" : "rgba(107,114,128,0.1)", color: u.status === "active" ? "#34d399" : "#6b7280" }}>{u.status}</span>
                </td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#4b5563", borderBottom: "1px solid #0f1117" }}>{u.joined}</td>
              </tr>
            )) : [
              ["Rahul Sharma","rahul@gmail.com",42,320,"active","2 Apr 2026"],
              ["Priya Singh","priya@gmail.com",18,180,"active","1 Apr 2026"],
              ["Arjun Mehta","arjun@gmail.com",95,540,"active","31 Mar 2026"],
              ["Sneha Patel","sneha@gmail.com",7,90,"inactive","30 Mar 2026"],
              ["Vikram Das","vikram@gmail.com",63,410,"active","29 Mar 2026"],
            ].map(([name,email,posts,likes,status,joined],i) => (
              <tr key={i}>
                <td style={{ padding: "10px", fontSize: "12px", color: "#d1d5db", borderBottom: "1px solid #0f1117" }}>{name}</td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#6b7280", borderBottom: "1px solid #0f1117" }}>{email}</td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#d1d5db", borderBottom: "1px solid #0f1117" }}>{posts}</td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#f472b6", borderBottom: "1px solid #0f1117" }}>{likes}</td>
                <td style={{ padding: "10px", fontSize: "12px", borderBottom: "1px solid #0f1117" }}>
                  <span style={{ padding: "3px 9px", borderRadius: "99px", fontSize: "11px", background: status === "active" ? "rgba(52,211,153,0.1)" : "rgba(107,114,128,0.1)", color: status === "active" ? "#34d399" : "#6b7280" }}>{status}</span>
                </td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#4b5563", borderBottom: "1px solid #0f1117" }}>{joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard