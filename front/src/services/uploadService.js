import api from './api.js';

// 이미지 업로드 서비스
const uploadService = {
  // 이미지 파일 업로드
  async uploadImage(file) {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await api.post('/upload/image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('이미지 업로드 실패:', error);
      throw error;
    }
  }
};

export default uploadService;
