import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", end: true, icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  )},
  { to: "/admin/parents", label: "Users", badge: "248", icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )},
  { to: "/admin/videos", label: "Videos", badge: "58", icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"/>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
    </svg>
  )},
  { to: "/admin/settings", label: "Settings", icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M12 2v2M12 20v2M2 12h2M20 12h2"/>
    </svg>
  )},
]

function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [time, setTime] = useState(new Date())
  const [notifOpen, setNotifOpen] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const hour = time.getHours()
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"
  const timeStr = time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  const dateStr = time.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })

  const pageName = NAV_ITEMS.find(n => n.to === location.pathname)?.label || "Dashboard"

  return (
    <div style={{ 
      display: "flex", 
      background: "#07080f", 
      height: "100vh",
      width: "100vw",
      overflow: "hidden",
      color: "#fff", 
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

        * { 
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1e2535; border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: #e1306c; }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-8px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .nav-link {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px; border-radius: 10px; margin-bottom: 3px;
          text-decoration: none; font-size: 13px; font-weight: 500;
          color: #4b5563; border: 1px solid transparent;
          transition: all 0.2s cubic-bezier(0.4,0,0.2,1);
          position: relative; overflow: hidden;
        }
        .nav-link:hover {
          color: #e2e8f0;
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.06);
          transform: translateX(2px);
        }
        .nav-link.active {
          color: #fff;
          background: linear-gradient(135deg, rgba(225,48,108,0.18), rgba(131,58,180,0.12));
          border-color: rgba(225,48,108,0.25);
        }
        .nav-link.active::before {
          content: '';
          position: absolute; left: 0; top: 50%; transform: translateY(-50%);
          width: 3px; height: 60%; background: linear-gradient(180deg, #e1306c, #833ab4);
          border-radius: 0 99px 99px 0;
        }
        .nav-link .icon-wrap {
          width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.04);
          transition: background 0.2s;
        }
        .nav-link.active .icon-wrap {
          background: linear-gradient(135deg, rgba(225,48,108,0.25), rgba(131,58,180,0.2));
        }
        .nav-link:hover .icon-wrap {
          background: rgba(255,255,255,0.08);
        }

        .topbar-btn {
          width: 36px; height: 36px; border-radius: 10px;
          border: 1px solid #1e2535; background: rgba(255,255,255,0.03);
          color: #6b7280; cursor: pointer; display: flex;
          align-items: center; justify-content: center;
          transition: all 0.2s; font-size: 15px;
        }
        .topbar-btn:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.1);
          color: #e2e8f0;
        }

        .content-area {
          animation: fadeUp 0.3s ease;
          height: 100%;
          overflow-y: auto;
        }
        .content-area::-webkit-scrollbar {
          width: 4px;
        }

        .notif-dot {
          width: 7px; height: 7px; background: #e1306c;
          border-radius: 50%; position: absolute; top: 7px; right: 7px;
          animation: pulse 2s infinite;
          border: 1.5px solid #07080f;
        }

        .collapse-btn {
          width: 28px; height: 28px; border-radius: 7px;
          border: 1px solid #1e2535; background: rgba(255,255,255,0.03);
          color: #4b5563; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s; font-size: 11px;
        }
        .collapse-btn:hover { background: rgba(255,255,255,0.07); color: #e2e8f0; }

        .sidebar-divider {
          height: 1px; background: linear-gradient(90deg, transparent, #1e2535 30%, #1e2535 70%, transparent);
          margin: 10px 0;
        }

        .status-pill {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 3px 9px; border-radius: 99px; font-size: 11px; font-weight: 500;
        }
        .status-live {
          background: rgba(225,48,108,0.1);
          color: #e1306c;
          border: 1px solid rgba(225,48,108,0.2);
        }
        .status-live::before {
          content: ''; width: 5px; height: 5px;
          background: #e1306c; border-radius: 50%;
          animation: pulse 1.5s infinite;
          display: inline-block;
        }
      `}</style>

      {/* ── SIDEBAR ── */}
      <div style={{
        width: collapsed ? "62px" : "210px",
        background: "linear-gradient(180deg, #0d1117 0%, #0a0d14 100%)",
        borderRight: "1px solid #1a2035",
        display: "flex", 
        flexDirection: "column",
        flexShrink: 0, 
        transition: "width 0.28s cubic-bezier(0.4,0,0.2,1)",
        overflow: "hidden", 
        position: "relative", 
        zIndex: 50,
        height: "100vh"
      }}>
        {/* Subtle glow */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "200px",
          background: "radial-gradient(ellipse at 50% -20%, rgba(225,48,108,0.08) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        {/* Logo Row */}
        <div style={{
          padding: "18px 14px 16px",
          borderBottom: "1px solid #1a2035",
          display: "flex", 
          alignItems: "center", 
          gap: "10px",
          justifyContent: collapsed ? "center" : "space-between",
          flexShrink: 0
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px",
              height: "32px",
              borderRadius: "9px",
              background: "linear-gradient(135deg,#667eea,#764ba2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              color: "#fff",
              fontSize: "14px"
            }}>
              🛡️
            </div>
            {!collapsed && (
              <span style={{ fontSize: "14px", fontWeight: "600", color: "#f1f5f9", whiteSpace: "nowrap" }}>
                Admin Panel
              </span>
            )}
          </div>
          {!collapsed && (
            <button className="collapse-btn" onClick={() => setCollapsed(true)}>‹</button>
          )}
        </div>

        {collapsed && (
          <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 6px", flexShrink: 0 }}>
            <button className="collapse-btn" onClick={() => setCollapsed(false)}>›</button>
          </div>
        )}

        {/* Nav */}
        <div style={{ 
          flex: 1, 
          padding: collapsed ? "12px 8px" : "12px 10px", 
          overflowY: "auto",
          overflowX: "hidden"
        }}>
          {!collapsed && (
            <div style={{ fontSize: "9px", color: "#2d3748", letterSpacing: "1.5px", textTransform: "uppercase", padding: "0 8px", marginBottom: "8px", fontWeight: "600" }}>
              Menu
            </div>
          )}

          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              style={collapsed ? { justifyContent: "center", padding: "10px" } : {}}
              title={collapsed ? item.label : ""}
            >
              <div className="icon-wrap">{item.icon}</div>
              {!collapsed && (
                <>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{
                      background: "linear-gradient(135deg,#e1306c,#833ab4)",
                      color: "#fff", fontSize: "10px", fontWeight: "700",
                      padding: "2px 7px", borderRadius: "99px", lineHeight: "1.4"
                    }}>{item.badge}</span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-divider" style={{ flexShrink: 0 }} />

        {/* Bottom Admin */}
        <div style={{ padding: collapsed ? "12px 8px" : "12px 10px", flexShrink: 0 }}>
          {/* Live Status */}
          {!collapsed && (
            <div style={{ padding: "0 4px", marginBottom: "10px" }}>
              <div className="status-pill status-live">Live</div>
            </div>
          )}

          {/* Time */}
          {!collapsed && (
            <div style={{
              padding: "8px 10px", borderRadius: "8px",
              background: "rgba(255,255,255,0.02)", border: "1px solid #1a2035",
              marginBottom: "8px"
            }}>
              <div style={{ fontSize: "16px", fontWeight: "600", color: "#f1f5f9", fontFamily: "'DM Mono', monospace" }}>{timeStr}</div>
              <div style={{ fontSize: "10px", color: "#374151", marginTop: "1px" }}>{dateStr}</div>
            </div>
          )}

          {/* Admin card */}
          <div
            onClick={() => navigate("/admin/settings")}
            style={{
              display: "flex", alignItems: "center", gap: "9px",
              padding: collapsed ? "8px" : "8px 10px", borderRadius: "9px",
              cursor: "pointer", transition: "background 0.2s",
              justifyContent: collapsed ? "center" : "flex-start"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            title={collapsed ? "Admin Settings" : ""}
          >
            <div style={{
              width: "30px", height: "30px", borderRadius: "50%", flexShrink: 0,
              background: "linear-gradient(135deg,#667eea,#764ba2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: "700", color: "#fff",
              boxShadow: "0 2px 8px rgba(102,126,234,0.3)"
            }}>AD</div>
            {!collapsed && (
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", color: "#e2e8f0" }}>Admin</div>
                <div style={{ fontSize: "10px", color: "#374151" }}>settings →</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT AREA ── */}
      <div style={{ 
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        minWidth: 0, 
        overflow: "hidden",
        height: "100vh"
      }}>
        {/* Top Bar - Fixed */}
        <div style={{
          height: "56px", 
          borderBottom: "1px solid #1a2035",
          background: "rgba(7,8,15,0.95)", 
          backdropFilter: "blur(12px)",
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between",
          padding: "0 24px", 
          flexShrink: 0, 
          position: "sticky", 
          top: 0, 
          zIndex: 40
        }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ fontSize: "11px", color: "#2d3748", fontWeight: "500" }}>Admin</div>
            <div style={{ color: "#1e2535", fontSize: "12px" }}>/</div>
            <div style={{ fontSize: "13px", fontWeight: "600", color: "#e2e8f0" }}>{pageName}</div>
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Search */}
            <div style={{
              display: "flex", alignItems: "center", gap: "8px",
              background: "rgba(255,255,255,0.03)", border: "1px solid #1a2035",
              borderRadius: "9px", padding: "6px 12px", width: "180px",
              transition: "all 0.2s"
            }}
              onFocus={e => { e.currentTarget.style.borderColor = "rgba(225,48,108,0.3)"; e.currentTarget.style.background = "rgba(225,48,108,0.04)" }}
              onBlur={e => { e.currentTarget.style.borderColor = "#1a2035"; e.currentTarget.style.background = "rgba(255,255,255,0.03)" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input placeholder="Search..." style={{
                background: "none", border: "none", outline: "none",
                color: "#9ca3af", fontSize: "12px", width: "100%", fontFamily: "inherit"
              }} />
            </div>

            {/* Notifications */}
            <div style={{ position: "relative" }}>
              <button className="topbar-btn" onClick={() => setNotifOpen(!notifOpen)}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </button>
              <div className="notif-dot" />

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

            {/* Settings */}
            <button className="topbar-btn" onClick={() => navigate("/admin/settings")}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M12 2v2M12 20v2M2 12h2M20 12h2"/>
              </svg>
            </button>

            {/* Admin Avatar */}
            <div style={{
              width: "32px", height: "32px", borderRadius: "9px",
              background: "linear-gradient(135deg,#667eea,#764ba2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: "700", cursor: "pointer",
              boxShadow: "0 2px 8px rgba(102,126,234,0.25)"
            }} onClick={() => navigate("/admin/settings")}>AD</div>
          </div>
        </div>

        {/* Page Content - Scrollable */}
        <div className="content-area" style={{ 
          flex: 1, 
          overflowY: "auto",
          padding: "24px 28px"
        }} key={location.pathname}>
          <Outlet />
        </div>
      </div>

      {/* Click outside notif */}
      {notifOpen && (
        <div onClick={() => setNotifOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 39 }} />
      )}
    </div>
  )
}

export default AdminLayout