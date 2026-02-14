import express from "express";
import {
  createMusic,
  createAlbum,
  getAllMusics,
  getAllAlbum,
  getAlbum,
} from "../controller/music.controller.js";
import multer from "multer";
import {
  artistAuthMiddleware,
  userAuthMiddleware,
} from "../middleware/auth.middleware.js";

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post(
  "/upload",
  artistAuthMiddleware,
  upload.single("music"),
  createMusic,
);
router.post("/album", artistAuthMiddleware, createAlbum);
router.get("/", userAuthMiddleware, getAllMusics);
router.get("/album", userAuthMiddleware, getAllAlbum);
router.get("/album/:albumId", userAuthMiddleware, getAlbum);
export default router;
