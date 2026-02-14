import musicModel from "../models/music.model.js";
import { uploadfile } from "../services/storage.service.js";
import albumModel from "../models/album.model.js";

export async function createMusic(req, res) {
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
      artist: req.user.id,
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
export async function createAlbum(req, res) {
  const { title, musics } = req.body;

  const album = await albumModel.create({
    title,
    musics: musics,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Album Created successfully",
    album: { album },
  });
}

export async function getAllMusics(req, res) {
  const getMusics = await musicModel
    .find()
    .limit(5)
    .populate("artist", "username email");

  res.status(200).json({
    message: "Musics fetched successfully",
    musics: getMusics,
  });
}

export async function getAllAlbum(req, res) {
  const getalbum = await albumModel
    .find()
    .select("title artist")
    .populate("artist", "username email");

  res.status(200).json({
    message: "Album Fetched successfull",
    albums: getalbum,
  });
}
export async function getAlbum(req, res) {
  const { albumId } = req.params.albumId;

  const getalbum = await albumModel
    .find(albumId)
    .populate("artist", "username email")
    .populate("musics");

  res.status(200).json({
    message: "Album fetched successfully",
    data: getalbum,
  });
}
