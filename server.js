const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const ffmpeg = require("fluent-ffmpeg");
const ffmpegPath = require("ffmpeg-static");

ffmpeg.setFfmpegPath(ffmpegPath);

const app = express();

app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

app.use("/outputs", express.static("outputs"));

app.get("/", (req, res) => {
    res.send("✅ ConvertWave Backend is Running!");
});

app.post("/convert/mp3-to-wav", upload.single("file"), (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded."
        });
    }

    const input = req.file.path;
    const output = `outputs/${Date.now()}.wav`;

    ffmpeg(input)
        .toFormat("wav")
        .on("end", () => {
            res.json({
                success: true,
                download: "/" + output
            });
        })
        .on("error", (err) => {
            console.error(err);
            res.status(500).json({
                success: false,
                message: "Conversion failed."
            });
        })
        .save(output);

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 ConvertWave server running on port ${PORT}`);
});