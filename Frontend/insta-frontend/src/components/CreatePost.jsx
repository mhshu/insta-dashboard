import { useState, useRef } from "react";
import axios from "axios";

function CreatePost({ onPostCreated }) {

  const [media, setMedia] = useState(null);
  const [preview, setPreview] = useState(null);
  const [mediaType, setMediaType] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;

    setMedia(file);
    setMediaType(file.type.startsWith("video/") ? "video" : "image");
    setPreview(URL.createObjectURL(file));
  };

  const createPost = async () => {

    if (!media) {
      alert("Pehle file select karo!");
      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();
      formData.append("media", media);
      formData.append("caption", caption);

      await axios.post("http://localhost:5000/create-post", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Post Published 🚀");

      setMedia(null);
      setPreview(null);
      setMediaType("");
      setCaption("");

      if (onPostCreated) onPostCreated();

    } catch (err) {

      console.log(err);
      alert("Upload Failed ❌");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="cp-wrap">

      <div className="cp-card">

        <h2 className="cp-title" style={{color:"white"}}>New Post</h2>

        {!preview ? (

          <div
            className="cp-drop"
            onClick={() => fileRef.current.click()}
          >

            <input
              ref={fileRef}
              type="file"
              accept="image/*,video/*"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files[0])}
            />

            <p>Photo ya Video select karo</p>

          </div>

        ) : (

          <div className="cp-preview">

            {mediaType === "video"
              ? <video src={preview} controls />
              : <img src={preview} alt="preview" />}

          </div>

        )}

        <input
          className="cp-caption"
          placeholder="Caption likho..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        <button
          className="cp-btn"
          onClick={createPost}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Publish Post"}
        </button>

      </div>


<style>{`

.cp-wrap{
  display:flex;
  justify-content:center;
  margin-bottom:40px;
}

.cp-card{
  width:100%;
  max-width:420px;
  background:#111;
  padding:30px;
  border-radius:14px;
  border:1px solid #222;
}

.cp-title{
  margin-bottom:20px;
  text-align:center;
}

.cp-drop{
  border:2px dashed #333;
  padding:40px;
  text-align:center;
  cursor:pointer;
  margin-bottom:20px;
}

.cp-preview img,
.cp-preview video{
  width:100%;
  max-height:300px;
  object-fit:cover;
  margin-bottom:15px;
}

.cp-caption{
  width:100%;
  padding:10px;
  margin-bottom:15px;
  background:#1a1a1a;
  border:1px solid #333;
  color:white;
}

.cp-btn{
  width:100%;
  padding:12px;
  border:none;
  background:#e1306c;
  color:white;
  cursor:pointer;
}

`}</style>

    </div>

  );
}

export default CreatePost;