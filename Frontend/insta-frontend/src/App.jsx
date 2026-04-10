import { useEffect, useState } from "react";
import Posts from "./components/Posts";
import CreatePost from "./components/CreatePost";

function App() {
  const [token, setToken] = useState(null);

  const login = () => {
    window.location.href = "http://localhost:5000/auth/login";
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get("token");

    if (accessToken) {
      localStorage.setItem("token", accessToken);
      setToken(accessToken);
      window.history.replaceState({}, document.title, "/");
    } else {
      const saved = localStorage.getItem("token");
      if (saved) setToken(saved);
    }
  }, []);

  return (
    <div style={{ background: "#0f0f0f", minHeight: "100vh", color: "#fff" }}>

      {/* HEADER */}
      <header
        style={{
          textAlign: "center",
          padding: "20px",
          borderBottom: "1px solid #222",
          position: "relative"
        }}
      >
        <h2 style={{color:"white"}}>Instagram Dashboard</h2>

        {token && (
          <button
            onClick={logout}
            style={{
              position: "absolute",
              right: "30px",
              top: "20px",
              background: "#dc2626",
              border: "none",
              padding: "6px 14px",
              borderRadius: "6px",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}
      </header>

      {!token ? (
        <div style={{ textAlign: "center", marginTop: "80px" }}>
          <p>Apna Instagram account connect karo</p>

          <button
            onClick={login}
            style={{
              marginTop: "10px",
              background:
                "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
              border: "none",
              padding: "12px 28px",
              borderRadius: "10px",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Login with Instagram
          </button>
        </div>
      ) : (
        <main style={{ width: "100%", padding: "40px 60px" }}>
          <CreatePost />
          <Posts />
        </main>
      )}
    </div>
  );
}

export default App;