import { useState } from "react"
import axios from "axios"

function Comments({ postId }) {
  const [comments, setComments] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const toggleComments = () => {
    if (open) {
      setOpen(false)
      return
    }

    // Load only if not already loaded
    if (comments.length === 0) {
      setLoading(true)
      axios.get(`http://localhost:5000/comments/${postId}`)
        .then(res => {
          setComments(res.data.data || [])
          setLoading(false)
          setOpen(true)
        })
        .catch(err => {
          console.log("Comments error:", err.message)
          setLoading(false)
        })
    } else {
      setOpen(true)
    }
  }

  return (
    <>
      <style>{`
        .cm-wrap * { box-sizing: border-box; }

        .cm-wrap {
          font-family: 'DM Sans', sans-serif;
        }

        /* Toggle button */
        .cm-toggle {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #555;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s;
        }

        .cm-toggle:hover { color: #aaa; }

        .cm-toggle-icon {
          font-size: 15px;
          transition: transform 0.25s ease;
        }

        .cm-toggle-icon.open { transform: rotate(180deg); }

        /* Comment list */
        .cm-list {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          animation: cmfade 0.25s ease;
        }

        @keyframes cmfade {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Single comment */
        .cm-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .cm-avatar {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #1e1e1e;
          border: 1px solid #2a2a2a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          flex-shrink: 0;
          color: #666;
        }

        .cm-bubble {
          background: #1a1a1a;
          border: 1px solid #242424;
          border-radius: 0 12px 12px 12px;
          padding: 8px 12px;
          flex: 1;
        }

        .cm-username {
          color: #e1306c;
          font-size: 12px;
          font-weight: 600;
          margin: 0 0 3px;
        }

        .cm-text {
          color: #bbb;
          font-size: 13px;
          margin: 0;
          line-height: 1.5;
        }

        /* Loading dots */
        .cm-loading {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 10px 0;
        }

        .cm-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #e1306c;
          animation: cmdot 1.2s ease-in-out infinite;
        }

        .cm-dot:nth-child(2) { animation-delay: 0.2s; }
        .cm-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes cmdot {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50%       { opacity: 1;   transform: scale(1.2); }
        }

        /* Empty */
        .cm-empty {
          color: #444;
          font-size: 13px;
          padding: 8px 0;
          font-style: italic;
        }
      `}</style>

      <div className="cm-wrap">

        {/* Toggle button */}
        <button className="cm-toggle" onClick={toggleComments}>
          <span className={`cm-toggle-icon${open ? " open" : ""}`}>▾</span>
          {open
            ? `Hide comments`
            : comments.length > 0
              ? `View ${comments.length} comment${comments.length > 1 ? "s" : ""}`
              : "View comments"
          }
        </button>

        {/* Loading dots */}
        {loading && (
          <div className="cm-loading">
            <div className="cm-dot" />
            <div className="cm-dot" />
            <div className="cm-dot" />
          </div>
        )}

        {/* Comments list */}
        {open && !loading && (
          <div className="cm-list">
            {comments.length === 0 ? (
              <p className="cm-empty">Abhi tak koi comment nahi...</p>
            ) : (
              comments.map(c => (
                <div key={c.id} className="cm-item">
                  <div className="cm-avatar">👤</div>
                  <div className="cm-bubble">
                    <p className="cm-username">@{c.username}</p>
                    <p className="cm-text">{c.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </>
  )
}

export default Comments