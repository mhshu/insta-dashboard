import { useState, useEffect } from "react"

function AdminSettings() {
  // State for profile
  const [profile, setProfile] = useState({
    fullName: "Admin User",
    email: "admin@panel.com",
    password: "••••••••"
  })
  
  // State for notifications
  const [notifs, setNotifs] = useState({ 
    signup: true, 
    video: true, 
    report: false 
  })
  
  // State for messages (success/error)
  const [message, setMessage] = useState({ text: "", type: "" })
  
  // State for confirmation modal
  const [confirmModal, setConfirmModal] = useState({ open: false, action: null, title: "" })
  
  // State for edited profile fields
  const [editedProfile, setEditedProfile] = useState({ ...profile })
  
  // Load saved settings from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("adminProfile")
    const savedNotifs = localStorage.getItem("adminNotifs")
    
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile)
      setProfile(parsed)
      setEditedProfile(parsed)
    }
    if (savedNotifs) {
      setNotifs(JSON.parse(savedNotifs))
    }
  }, [])
  
  // Save profile changes
  const handleSaveProfile = () => {
    setProfile({ ...editedProfile })
    localStorage.setItem("adminProfile", JSON.stringify(editedProfile))
    setMessage({ text: "✅ Profile updated successfully!", type: "success" })
    setTimeout(() => setMessage({ text: "", type: "" }), 3000)
  }
  
  // Save notification settings
  const handleToggleNotif = (key) => {
    const newNotifs = { ...notifs, [key]: !notifs[key] }
    setNotifs(newNotifs)
    localStorage.setItem("adminNotifs", JSON.stringify(newNotifs))
    setMessage({ text: `🔔 ${key === "signup" ? "Signup" : key === "video" ? "Video" : "Report"} notifications ${newNotifs[key] ? "enabled" : "disabled"}`, type: "success" })
    setTimeout(() => setMessage({ text: "", type: "" }), 2000)
  }
  
  // Handle dangerous actions
  const handleDangerAction = (action) => {
    setConfirmModal({ 
      open: true, 
      action: action, 
      title: action === "clearVideos" ? "Clear All Videos" : "Reset All Parents" 
    })
  }
  
  const confirmAction = () => {
    const { action } = confirmModal
    
    if (action === "clearVideos") {
      localStorage.removeItem("videosData")
      setMessage({ text: "⚠️ All videos have been cleared!", type: "error" })
    } else if (action === "resetParents") {
      localStorage.removeItem("parentsData")
      setMessage({ text: "⚠️ All parents data has been reset!", type: "error" })
    }
    
    setConfirmModal({ open: false, action: null, title: "" })
    setTimeout(() => setMessage({ text: "", type: "" }), 3000)
  }
  
  const boxStyle = { background: "#161b27", border: "1px solid #1e2535", borderRadius: "12px", padding: "20px" }

  const Toggle = ({ on, toggle }) => (
    <div onClick={toggle} style={{ 
      width: "36px", height: "20px", background: on ? "#e1306c" : "#1e2535", 
      borderRadius: "99px", position: "relative", cursor: "pointer", 
      transition: "background 0.2s", flexShrink: 0 
    }}>
      <div style={{ 
        position: "absolute", width: "14px", height: "14px", background: "#fff", 
        borderRadius: "50%", top: "3px", left: on ? "19px" : "3px", 
        transition: "left 0.2s" 
      }}></div>
    </div>
  )

  return (
    <div>
      {/* Message Toast */}
      {message.text && (
        <div style={{
          position: "fixed", top: "20px", right: "20px", zIndex: 1000,
          background: message.type === "success" ? "#10b981" : "#ef4444",
          color: "#fff", padding: "12px 20px", borderRadius: "10px",
          fontSize: "13px", fontWeight: "500", boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          animation: "slideIn 0.3s ease"
        }}>
          {message.text}
        </div>
      )}
      
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
      
      {/* Confirmation Modal */}
      {confirmModal.open && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }} onClick={() => setConfirmModal({ open: false, action: null, title: "" })}>
          <div style={{
            background: "#0f1117", border: "1px solid #1e2535", borderRadius: "16px",
            padding: "24px", maxWidth: "400px", width: "90%", textAlign: "center"
          }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>⚠️</div>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#f1f5f9", marginBottom: "8px" }}>
              {confirmModal.title}
            </h3>
            <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
              This action cannot be undone. Are you sure?
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirmModal({ open: false, action: null, title: "" })} style={{
                background: "#1e2535", color: "#9ca3af", border: "none",
                padding: "8px 20px", borderRadius: "8px", fontSize: "13px",
                cursor: "pointer"
              }}>Cancel</button>
              <button onClick={confirmAction} style={{
                background: "#dc2626", color: "#fff", border: "none",
                padding: "8px 20px", borderRadius: "8px", fontSize: "13px",
                cursor: "pointer"
              }}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "18px", fontWeight: "500" }}>Settings</h1>
        <p style={{ fontSize: "12px", color: "#4b5563", marginTop: "2px" }}>Admin profile aur preferences</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>

        {/* Profile Section */}
        <div style={boxStyle}>
          <div style={{ fontSize: "13px", fontWeight: "500", marginBottom: "4px" }}>Admin Profile</div>
          <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "16px" }}>Apni details update karo</div>
          
          <div style={{ 
            width: "64px", height: "64px", borderRadius: "50%", 
            background: "linear-gradient(135deg,#667eea,#764ba2)", 
            display: "flex", alignItems: "center", justifyContent: "center", 
            fontSize: "22px", fontWeight: "500", marginBottom: "12px",
            cursor: "pointer", position: "relative"
          }}>
            {editedProfile.fullName.split(" ").map(n => n[0]).join("")}
            <div style={{
              position: "absolute", bottom: "0", right: "0", width: "20px", height: "20px",
              background: "#1e2535", borderRadius: "50%", display: "flex",
              alignItems: "center", justifyContent: "center", fontSize: "10px"
            }}>✎</div>
          </div>
          
          {[
            ["fullName", "Full Name", "text"],
            ["email", "Email", "email"],
            ["password", "Password", "password"]
          ].map(([key, label, type]) => (
            <div key={key} style={{ marginBottom: "12px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#6b7280", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                {label}
              </label>
              <input 
                value={editedProfile[key]} 
                onChange={(e) => setEditedProfile({ ...editedProfile, [key]: e.target.value })}
                type={type} 
                style={{ 
                  width: "100%", background: "#0f1117", border: "1px solid #1e2535", 
                  borderRadius: "8px", padding: "8px 12px", color: "#e2e8f0", 
                  fontSize: "13px", outline: "none", fontFamily: "sans-serif" 
                }} 
              />
            </div>
          ))}
          
          <button 
            onClick={handleSaveProfile} 
            style={{ 
              background: "#e1306c", color: "#fff", border: "none", 
              padding: "8px 20px", borderRadius: "8px", fontSize: "13px", 
              cursor: "pointer", transition: "opacity 0.2s"
            }}
            onMouseEnter={e => e.target.style.opacity = "0.85"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >
            Save Changes
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Notifications Section */}
          <div style={boxStyle}>
            <div style={{ fontSize: "13px", fontWeight: "500", marginBottom: "4px" }}>Notifications</div>
            <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "14px" }}>Kya alerts chahiye</div>
            {[
              ["signup", "New Parent Signup", "Jab koi naya parent register kare"],
              ["video", "New Video Upload", "Jab koi video upload ho"],
              ["report", "Weekly Reports", "Summary email har week"],
            ].map(([key, label, sub]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #1e2535" }}>
                <div>
                  <div style={{ fontSize: "13px", color: "#d1d5db" }}>{label}</div>
                  <div style={{ fontSize: "11px", color: "#4b5563", marginTop: "2px" }}>{sub}</div>
                </div>
                <Toggle on={notifs[key]} toggle={() => handleToggleNotif(key)} />
              </div>
            ))}
            
            {/* Current Notification Status */}
            <div style={{ marginTop: "12px", padding: "10px", background: "#0f1117", borderRadius: "8px" }}>
              <div style={{ fontSize: "10px", color: "#4b5563", marginBottom: "6px" }}>Current Status:</div>
              <div style={{ display: "flex", gap: "12px", fontSize: "10px", flexWrap: "wrap" }}>
                <span>📧 Signup: {notifs.signup ? "✅ ON" : "❌ OFF"}</span>
                <span>📹 Video: {notifs.video ? "✅ ON" : "❌ OFF"}</span>
                <span>📊 Report: {notifs.report ? "✅ ON" : "❌ OFF"}</span>
              </div>
            </div>
          </div>

          {/* Danger Zone Section */}
          <div style={boxStyle}>
            <div style={{ fontSize: "13px", fontWeight: "500", marginBottom: "4px", color: "#f87171" }}>Danger Zone</div>
            <div style={{ fontSize: "11px", color: "#4b5563", marginBottom: "14px" }}>Irreversible actions</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <button 
                onClick={() => handleDangerAction("clearVideos")}
                style={{ 
                  background: "rgba(220,38,38,0.12)", color: "#f87171", 
                  border: "1px solid rgba(220,38,38,0.3)", padding: "8px 20px", 
                  borderRadius: "8px", fontSize: "13px", cursor: "pointer", 
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => { e.target.style.background = "rgba(220,38,38,0.2)"; e.target.style.borderColor = "#f87171" }}
                onMouseLeave={e => { e.target.style.background = "rgba(220,38,38,0.12)"; e.target.style.borderColor = "rgba(220,38,38,0.3)" }}
              >
                🗑️ Clear All Videos
              </button>
              <button 
                onClick={() => handleDangerAction("resetParents")}
                style={{ 
                  background: "rgba(220,38,38,0.12)", color: "#f87171", 
                  border: "1px solid rgba(220,38,38,0.3)", padding: "8px 20px", 
                  borderRadius: "8px", fontSize: "13px", cursor: "pointer",
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => { e.target.style.background = "rgba(220,38,38,0.2)"; e.target.style.borderColor = "#f87171" }}
                onMouseLeave={e => { e.target.style.background = "rgba(220,38,38,0.12)"; e.target.style.borderColor = "rgba(220,38,38,0.3)" }}
              >
                🔄 Reset All Parents
              </button>
            </div>
            <div style={{ marginTop: "12px", fontSize: "10px", color: "#4b5563", textAlign: "center" }}>
              These actions will delete all data from localStorage
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSettings