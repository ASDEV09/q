import express from "express";
import multer from "multer";
import { uploadImage } from "../contoller/upload.mjs";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Route
router.post("/upload", upload.single("image"), uploadImage);

export default router;
