import jwt from "jsonwebtoken";
import musicModel from "../models/music.model.js";
import {uploadfile} from "../services/storage.service.js";

export async function musicController(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized. Please login again.",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }

  if (decoded.role !== "artist") {
    return res.status(403).json({
      message:
        "You don't have permission to upload music. Please create an artist account.",
    });
  }

  const { title } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({
      message: "Music file is required",
    });
  }

  try {
    const result = await uploadfile(file.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: decoded.id,
    });

    return res.status(201).json({
      message: "Song uploaded successfully",
      music,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to upload music",
      error: error.message,
    });
  }
}
