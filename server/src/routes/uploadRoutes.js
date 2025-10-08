import express from 'express';
import upload from '../middleware/upload.js';
import { uploadImage } from '../controllers/uploadController.js';

const router = express.Router();

// POST /api/upload/image - 이미지 업로드
router.post('/image', upload.single('image'), uploadImage);

export default router;
