import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import campRoutes from './routes/campRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import errorHandler from './middleware/errorHandler.js';

// 환경 변수 로드
dotenv.config();

const app = express();

// 미들웨어 설정
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API 라우트
app.use('/api/camps', campRoutes);
app.use('/api/upload', uploadRoutes);

// 기본 라우트
app.get('/', (req, res) => {
  res.json({
    message: '어나더에듀 API 서버',
    version: '1.0.0',
    endpoints: {
      camps: '/api/camps'
    }
  });
});

// 404 핸들러
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: '요청한 리소스를 찾을 수 없습니다.',
    statusCode: 404
  });
});

// 에러 핸들러
app.use(errorHandler);

export default app;
