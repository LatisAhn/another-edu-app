// 이미지 업로드 컨트롤러
export const uploadImage = (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: '파일이 업로드되지 않았습니다.',
        statusCode: 400
      });
    }

    // 파일명을 소문자로 변환하고 공백 제거
    const fileName = req.file.filename;
    const imagePath = `/images/camps/${fileName}`;

    res.json({
      success: true,
      data: {
        fileName: fileName,
        imagePath: imagePath,
        size: req.file.size,
        mimeType: req.file.mimetype
      },
      message: '이미지가 성공적으로 업로드되었습니다.'
    });
  } catch (error) {
    next(error);
  }
};
