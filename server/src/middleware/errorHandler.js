// 에러 핸들러 미들웨어
const errorHandler = (err, req, res, next) => {
  console.error('❌ 에러 발생:', err);

  // PostgreSQL 에러 처리
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      error: '중복된 데이터가 존재합니다.',
      statusCode: 409
    });
  }

  if (err.code === '23503') {
    return res.status(400).json({
      success: false,
      error: '참조 무결성 제약조건 위반입니다.',
      statusCode: 400
    });
  }

  // 기본 에러 응답
  const statusCode = err.statusCode || 500;
  const message = err.message || '서버 내부 오류가 발생했습니다.';

  res.status(statusCode).json({
    success: false,
    error: message,
    statusCode: statusCode,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export default errorHandler;
