const express = require("express");
const cors = require("cors");
const path = require("path");
const ytdlp = require("yt-dlp-exec");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/download", async (req, res) => {

    const { url } = req.body;

    try {

        await ytdlp(url, {
            format: "mp4",
            output: "video.mp4"
        });

        res.json({
            success: true,
            file: "/video.mp4"
        });

    } catch (e) {

        res.json({
            success: false
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

console.log("Serveur lancé");

});