import express from "express";
import { downloadVideo, getVideoInfo } from "../Controllers/videoController.js";

const router = express.Router();

router.post("/info", getVideoInfo);
router.post("/download", downloadVideo);

export default router;
