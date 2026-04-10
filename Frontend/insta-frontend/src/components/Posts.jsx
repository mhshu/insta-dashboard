import { useEffect, useState } from "react";
import axios from "axios";

function Posts() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:5000/posts")
      .then(res => setPosts(res.data.data || []))
      .catch(err => console.log(err));

  }, []);

  const isVideo = (url = "") =>
    url.includes(".mp4") ||
    url.includes(".mov") ||
    url.includes(".avi") ||
    url.includes(".webm");

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (

    <div className="posts-page">

      <h2 className="title">Instagram Posts</h2>

      <div className="posts-grid">

        {posts.map(post => (

          <div key={post.id} className="post-card">

            <div className="post-header">
              <span>📸</span>
              <div>
                <p className="username">Your Instagram</p>
                <p className="time">{formatTime(post.timestamp)}</p>
              </div>
            </div>

            <div className="media">

              {isVideo(post.media_url)
                ? <video src={post.media_url} controls />
                : <img src={post.media_url} alt="post" />}

            </div>

            <div className="post-body">

              <div className="stats">
                ❤️ {post.like_count ?? 0}
                <span> 💬 {post.comments_count ?? 0}</span>
              </div>

              {post.caption && (
                <p className="caption">
                  <strong>you</strong> {post.caption}
                </p>
              )}

            </div>

          </div>

        ))}

      </div>

<style>{`

.posts-page{
  width:80%;
}

.title{
  text-align:center;
  margin-bottom:40px;
}

.posts-grid{
  max-width:1400px;
  margin:0 auto;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:30px;
}

.post-card{
  background:#111;
  border-radius:12px;
  border:1px solid #222;
  overflow:hidden;
}

.post-header{
  display:flex;
  gap:10px;
  padding:10px;
}

.media{
  height:300px;
}

.media img,
.media video{
  width:100%;
  height:100%;
  object-fit:cover;
}

.post-body{
  padding:12px;
}

.stats{
  margin-bottom:10px;
}

.caption{
  color:#ccc;
}

`}</style>

    </div>

  );
}

export default Posts;