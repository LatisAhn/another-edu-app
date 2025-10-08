import api from './api.js';

// 캠프 서비스
const campService = {
  // 모든 캠프 조회
  async getAllCamps(filters = {}) {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.location) params.append('location', filters.location);
      if (filters.consultant) params.append('consultant', filters.consultant);

      const response = await api.get(`/camps?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('캠프 목록 조회 실패:', error);
      throw error;
    }
  },

  // 특정 캠프 조회
  async getCampById(id) {
    try {
      const response = await api.get(`/camps/${id}`);
      return response.data;
    } catch (error) {
      console.error('캠프 조회 실패:', error);
      throw error;
    }
  },

  // 캠프 생성
  async createCamp(campData) {
    try {
      const response = await api.post('/camps', campData);
      return response.data;
    } catch (error) {
      console.error('캠프 생성 실패:', error);
      throw error;
    }
  },

  // 캠프 수정
  async updateCamp(id, campData) {
    try {
      const response = await api.put(`/camps/${id}`, campData);
      return response.data;
    } catch (error) {
      console.error('캠프 수정 실패:', error);
      throw error;
    }
  },

  // 캠프 삭제
  async deleteCamp(id) {
    try {
      const response = await api.delete(`/camps/${id}`);
      return response.data;
    } catch (error) {
      console.error('캠프 삭제 실패:', error);
      throw error;
    }
  }
};

export default campService;
