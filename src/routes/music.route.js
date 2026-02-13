import express from "express";
import {musicController} from '../controller/music.controller.js'
import multer from "multer";

const upload=multer({
    storage:multer.memoryStorage()
})


const router = express.Router();

router.post("/upload",upload.single('music'),musicController);

export default router;
