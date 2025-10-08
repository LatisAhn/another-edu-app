import express from 'express';
import {
  getAllCamps,
  getCampById,
  createCamp,
  updateCamp,
  deleteCamp
} from '../controllers/campController.js';

const router = express.Router();

// GET /api/camps - 모든 캠프 조회
router.get('/', getAllCamps);

// GET /api/camps/:id - 특정 캠프 조회
router.get('/:id', getCampById);

// POST /api/camps - 캠프 생성
router.post('/', createCamp);

// PUT /api/camps/:id - 캠프 수정
router.put('/:id', updateCamp);

// DELETE /api/camps/:id - 캠프 삭제
router.delete('/:id', deleteCamp);

export default router;
