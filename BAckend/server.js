require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const cloudinary = require("./cloudinary");

const app = express();

app.use(cors());
app.use(express.json());

/* ======================
   Ensure uploads folder exists
====================== */
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

/* ======================
   Multer Storage
====================== */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// Increased file size limit to 100MB for videos
const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }
});

/* ======================
   Static folder
====================== */
app.use("/uploads", express.static("uploads"));

/* ======================
   ENV Variables
====================== */
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const IG_USER_ID = process.env.IG_USER_ID;
const APP_ID = process.env.APP_ID;
const APP_SECRET = process.env.APP_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI;
const PORT = process.env.PORT || 5000;

console.log("ACCESS_TOKEN:", ACCESS_TOKEN ? "Loaded ✅" : "Missing ❌");
console.log("IG_USER_ID:", IG_USER_ID);

/* ======================
   Delay function
====================== */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/* ======================
   Safe file cleanup helper
====================== */
const safeDelete = (filePath) => {
  try {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.log("Warning: Could not delete temp file:", err.message);
  }
};

/* ======================
   Poll Instagram container status
   Waits until FINISHED or ERROR (max 20 attempts x 10s = ~3 min)
====================== */
const waitForContainerReady = async (creationId) => {
  const MAX_ATTEMPTS = 20;
  const POLL_INTERVAL_MS = 10000; // 10 seconds

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    console.log(`⏳ Checking container status... Attempt ${attempt}/${MAX_ATTEMPTS}`);

    const statusRes = await axios.get(
      `https://graph.instagram.com/${creationId}`,
      {
        params: {
          fields: "status_code,status",
          access_token: ACCESS_TOKEN
        }
      }
    );

    const { status_code, status } = statusRes.data;
    console.log(`   Status: ${status_code} | ${status}`);

    if (status_code === "FINISHED") {
      console.log("✅ Container is ready to publish!");
      return;
    }

    if (status_code === "ERROR" || status_code === "EXPIRED") {
      throw new Error(
        `Instagram container processing failed. status_code: ${status_code}, status: ${status}`
      ); 
    }

    // Still IN_PROGRESS — wait before next check
    await delay(POLL_INTERVAL_MS);
  }

  throw new Error("Container processing timed out after 3 minutes. Try a shorter/smaller video.");
};

/* ======================
   Get All Instagram Posts
====================== */
app.get("/posts", async (req, res) => {
  try {
    const response = await axios.get(
      `https://graph.instagram.com/${IG_USER_ID}/media`,
      {
        params: {
          fields: "id,caption,media_url,permalink,like_count,comments_count,timestamp",
          access_token: ACCESS_TOKEN
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.log("Posts Error:", error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});
/* ======================
   Get Comments
====================== */
app.get("/comments/:postId", async (req, res) => {
  try {
    const postId = req.params.postId;
    const response = await axios.get(
      `https://graph.instagram.com/${postId}/comments`,
      {
        params: {
          fields: "id,text,username,timestamp",
          access_token: ACCESS_TOKEN
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.log("Comments Error:", error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

/* ======================
   Get Likes Count
====================== */
app.get("/likes/:postId", async (req, res) => {
  try {
    const postId = req.params.postId;
    const response = await axios.get(
      `https://graph.instagram.com/${postId}`,
      {
        params: {
          fields: "like_count",
          access_token: ACCESS_TOKEN
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.log("Likes Error:", error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

/* ======================
   Create Instagram Post (FIXED - with video polling)
====================== */
app.post("/create-post", upload.single("media"), async (req, res) => {
  const localFilePath = req.file?.path;

  try {
    const caption = req.body.caption;

    if (!req.file) {
      return res.status(400).json({ error: "Media file is required" });
    }

    console.log("📁 File received:", req.file.originalname, `(${(req.file.size / 1024 / 1024).toFixed(2)} MB)`);

    // ── Step 1: Upload to Cloudinary ──────────────────────────────
    console.log("☁️  Uploading to Cloudinary...");
    const result = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
      folder: "instagram_posts",
      timeout: 120000 // 2-minute timeout for large videos
    });

    const mediaType = result.resource_type === "video" ? "VIDEO" : "IMAGE";
    const mediaUrl = encodeURI(result.secure_url);

    console.log("✅ Cloudinary upload done:", mediaUrl);
    console.log("📹 Media Type:", mediaType);

    // Clean up local temp file right after Cloudinary upload
    safeDelete(localFilePath);

    // ── Step 2: Create Instagram Media Container ──────────────────
    console.log("📦 Creating Instagram media container...");

    const containerParams = {
      access_token: ACCESS_TOKEN,
      ...(caption && { caption })
    };

    if (mediaType === "VIDEO") {
      containerParams.video_url = mediaUrl;
      containerParams.media_type = "REELS"; // Required for video posts on newer API versions
    } else {
      containerParams.image_url = mediaUrl;
    }

    const containerRes = await axios.post(
      `https://graph.instagram.com/v19.0/${IG_USER_ID}/media`,
      null,
      { params: containerParams }
    );

    const creationId = containerRes.data.id;
    console.log("📦 Container created. ID:", creationId);

    // ── Step 3: Wait for container to be ready ────────────────────
    // For images: small fixed delay. For videos: poll until FINISHED.
    if (mediaType === "IMAGE") {
      console.log("🖼️  Image — waiting 5 seconds before publish...");
      await delay(5000);
    } else {
      console.log("🎬 Video — polling container status until ready...");
      await waitForContainerReady(creationId);
    }

    // ── Step 4: Publish ───────────────────────────────────────────
    console.log("🚀 Publishing post...");
    const publishRes = await axios.post(
      `https://graph.instagram.com/v19.0/${IG_USER_ID}/media_publish`,
      null,
      {
        params: {
          creation_id: creationId,
          access_token: ACCESS_TOKEN
        }
      }
    );

    console.log("🎉 Post published! ID:", publishRes.data.id);

    res.json({
      success: true,
      message: "Post published successfully 🚀",
      data: publishRes.data
    });

  } catch (error) {
    // Detailed server-side logging so you can see exact Instagram error
    console.error("❌ Create Post Error:");
    console.error(JSON.stringify(error.response?.data || error.message, null, 2));

    // Clean up local file on error (if not already deleted)
    safeDelete(localFilePath);

    res.status(500).json({
      error: error.response?.data || error.message
    });
  }
});

/* ======================
   Instagram Login
====================== */
app.get("/auth/login", (req, res) => {
const url =
"https://www.facebook.com/v19.0/dialog/oauth" +
"?client_id=" + APP_ID +
"&redirect_uri=" + REDIRECT_URI +
"&scope=pages_show_list,pages_read_engagement,instagram_basic" +
"&response_type=code" +
"&auth_type=rerequest";

// const url =
// "https://www.facebook.com/v19.0/dialog/oauth" +
// "?client_id=" + APP_ID +
// "&redirect_uri=" + REDIRECT_URI +
// "&scope=pages_show_list,instagram_basic,instagram_manage_comments,instagram_manage_insights,pages_read_engagement" +
// "&response_type=code";

res.redirect(url);

});

/* ======================
   Auth Callback
====================== */

app.get("/auth/callback", async (req, res) => {

try {

const code = req.query.code;

// 🔹 Step 1: Code print
console.log("Authorization Code:", code);

const response = await axios.get(
"https://graph.facebook.com/v19.0/oauth/access_token",
{
params: {
client_id: APP_ID,
client_secret: APP_SECRET,
redirect_uri: REDIRECT_URI,
code: code
}
}
);

// 🔹 Step 2: Full response print
console.log("Full Response Data:");
console.log(response.data);

// 🔹 Step 3: Access Token print
const accessToken = response.data.access_token;
console.log("Access Token:", accessToken);

res.redirect("http://localhost:5173/?token=" + accessToken);

} catch (error) {

// 🔹 Error print
console.log("Error:");
console.log(error.response?.data || error.message);

res.json(error.response?.data || error.message);

}

});

/* ======================
   Start Server
====================== */
// Increase timeout for long video processing requests (5 minutes)
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

server.timeout = 5 * 60 * 1000; // 5 minutes