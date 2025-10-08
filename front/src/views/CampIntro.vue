<template>
  <div class="camp-intro">
    <!-- Header -->
    <header class="header">
      <div class="brand">어나더에듀</div>
      <button class="admin-btn" @click="goToAdmin">관리자</button>
    </header>

    <!-- Main Banner -->
    <section class="banner">
      <div class="banner-image">
        <img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920&q=80" alt="영어 캠프" />
        <div class="banner-overlay">
          <h1 class="banner-title">글로벌 영어 캠프</h1>
          <p class="banner-subtitle">세계로 나아가는 첫걸음, 어나더에듀와 함께</p>
        </div>
      </div>
    </section>

    <!-- Recruiting Section -->
    <section class="recruiting-section">
      <h2 class="section-title">모집중</h2>
      
      <!-- Empty State -->
      <div v-if="camps.length === 0" class="empty-state">
        <svg viewBox="0 0 100 100" width="120" height="120" class="empty-icon">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#d1d5db" stroke-width="2"/>
          <path d="M30 50 L50 30 L70 50 M50 35 L50 70" fill="none" stroke="#d1d5db" stroke-width="2"/>
        </svg>
        <h3 class="empty-title">등록된 캠프가 없습니다</h3>
        <p class="empty-description">관리자 페이지에서 새로운 캠프를 등록해주세요.</p>
        <button class="empty-action-btn" @click="goToAdmin">캠프 등록하러 가기</button>
      </div>
      
      <div v-else class="camp-cards">
        <div 
          v-for="camp in camps" 
          :key="camp.id" 
          class="camp-card"
          @click="onCardClick(camp)"
          @mouseenter="onCardHover"
          @mouseleave="onCardLeave"
        >
          <div class="card-image">
            <img 
              v-if="camp.imageUrl && !camp.imageError" 
              :src="camp.imageUrl" 
              :alt="camp.name" 
              class="camp-image"
              @error="handleImageError(camp)"
            />
            <svg v-else viewBox="0 0 100 60" width="100" height="60">
              <!-- Mountain 1 -->
              <path d="M10 50 L30 20 L50 50 Z" fill="none" stroke="#ff6b35" stroke-width="2"/>
              <!-- Mountain 2 -->
              <path d="M40 50 L60 15 L80 50 Z" fill="none" stroke="#ff6b35" stroke-width="2"/>
              <!-- Sun -->
              <circle cx="75" cy="15" r="8" fill="none" stroke="#ff6b35" stroke-width="2"/>
            </svg>
          </div>
          <h3 class="camp-title">{{ camp.name }}</h3>
          <div class="camp-details">
            <div class="detail-item">
              <span class="label">지역:</span>
              <span class="value">{{ camp.location }}</span>
            </div>
            <div class="detail-item">
              <span class="label">대상:</span>
              <span class="value">{{ camp.target }}</span>
            </div>
            <div class="detail-item">
              <span class="label">기간:</span>
              <span class="value">{{ camp.period }}</span>
            </div>
            <div class="detail-item">
              <span class="label">숙박:</span>
              <span class="value">{{ camp.accommodation }}</span>
            </div>
            <div class="detail-item">
              <span class="label">가격:</span>
              <span class="value">{{ camp.price }}</span>
            </div>
            <div class="detail-item">
              <span class="label">컨설턴트:</span>
              <span class="value">{{ camp.consultant }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-info">
            <p class="info-item">
              <span class="info-label">주소</span>
              <span class="info-text">산본인베스텔 오피스텔 경기 군포시 산본천로 62</span>
            </p>
            <p class="info-item">
              <span class="info-label">대표이사</span>
              <span class="info-text">고은미</span>
            </p>
            <p class="info-item">
              <span class="info-label">전화</span>
              <span class="info-text">010-4311-5621</span>
            </p>
            <p class="info-item">
              <span class="info-label">이메일</span>
              <span class="info-text">vietnam0720@naver.com</span>
            </p>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="copyright">Copyright 어나더에듀 2025. All Right Reserved.</p>
          <p class="created-by">Created by Another Technology.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'CampIntro',
  data() {
    return {
      camps: [
        {
          id: 1,
          name: 'TAS 국제학교',
          location: '베트남 호치민',
          target: '유치부, 초등부, 중고등부',
          period: '26/01/04 ~ 26/02/07 (5주)',
          accommodation: '레지던스 호텔 (5성)',
          price: '$3,600 (2주 - 보호자1 + 자녀1)',
          consultant: '고원장',
          link: 'https://blog.naver.com/another202',
          imageUrl: '/images/camps/hochiminh.png'
        },
        {
          id: 2,
          name: '이프렌즈 어학원',
          location: '필리핀 세브',
          target: '주니어',
          period: '26/01/04 ~ 26/01/31 (4주)',
          accommodation: '알리시아 바닐라드 호텔 캠퍼스',
          price: '468만원 (4주 보호자1 + 자녀1)',
          consultant: '고원장',
          link: 'https://blog.naver.com/another202/223954228268',
          imageUrl: '/images/camps/efriends.png'
        },
        {
          id: 3,
          name: '나트랑 영어캠프',
          location: '베트남 나트랑',
          target: '유치부, 초등부, 중등부',
          period: '25/09/28 ~ 25/10/11 (2주)',
          accommodation: '멜리아 빈펄 엠파이어 호텔 (5성)',
          price: '$2,700 (2주기준 보호자1 + 자녀1)',
          consultant: '고원장',
          link: 'https://blog.naver.com/another202/223900892213',
          imageUrl: '/images/camps/nhatrang.png'
        }
      ]
    }
  },
  mounted() {
    // localStorage에서 캠프 데이터 불러오기
    const savedCamps = localStorage.getItem('camps')
    if (savedCamps) {
      this.camps = JSON.parse(savedCamps)
    }
  },
  methods: {
    goToAdmin() {
      this.$router.push('/admin')
    },
    onCardClick(camp) {
      if (camp.link) {
        window.open(camp.link, '_blank')
      }
    },
    handleImageError(camp) {
      // 이미지 로드 실패 시 에러 플래그 설정
      camp.imageError = true
      this.$forceUpdate()
    },
    onCardHover(event) {
      event.currentTarget.style.transform = 'translateY(-5px)'
      event.currentTarget.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)'
    },
    onCardLeave(event) {
      event.currentTarget.style.transform = 'translateY(0)'
      event.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)'
    }
  }
}
</script>

<style scoped>
.camp-intro {
  min-height: 100vh;
  background-color: #f8fafc;
  color: #1f2937;
  font-family: 'Arial', sans-serif;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-bottom: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.brand {
  font-size: 24px;
  font-weight: bold;
  color: #ffffff;
}

.admin-btn {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid white;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.admin-btn:hover {
  background-color: white;
  color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
}

/* Banner */
.banner {
  padding: 0;
  text-align: center;
  margin-top: 30px;
  margin-bottom: 40px;
}

.banner-image {
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;
}

.banner-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
}

.banner-title {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 16px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.banner-subtitle {
  font-size: 20px;
  font-weight: 300;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* Recruiting Section */
.recruiting-section {
  padding: 40px;
}

.section-title {
  text-align: center;
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 40px;
  color: #1f2937;
}

.camp-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

.camp-card {
  background-color: #fff;
  color: #000;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.camp-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.card-image {
  text-align: center;
  margin-bottom: 20px;
  padding: 8px;
  background-color: #f9fafb;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  min-height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.camp-image {
  width: 100%;
  max-height: 220px;
  object-fit: contain;
  border-radius: 4px;
}

.camp-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #000;
  text-align: center;
}

.camp-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  gap: 12px;
}

.detail-item:last-child {
  border-bottom: none;
}

.label {
  font-weight: 600;
  color: #374151;
  min-width: 80px;
  flex-shrink: 0;
}

.value {
  color: #6b7280;
  text-align: right;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 80px 40px;
  max-width: 600px;
  margin: 0 auto;
}

.empty-icon {
  margin-bottom: 24px;
  opacity: 0.6;
}

.empty-title {
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 12px;
}

.empty-description {
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 24px;
  line-height: 1.6;
}

.empty-action-btn {
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.empty-action-btn:hover {
  background-color: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

/* Footer */
.footer {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin-top: 40px;
  padding: 30px 40px 15px 40px;
}

.footer-content {
  text-align: left;
}

.footer-section {
  margin-bottom: 15px;
}

.footer-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-item {
  display: flex;
  flex-direction: row;
  gap: 8px;
  margin: 0;
  line-height: 1.6;
}

.info-label {
  font-weight: 600;
  opacity: 0.9;
  font-size: 14px;
  min-width: 70px;
  flex-shrink: 0;
}

.info-text {
  opacity: 0.95;
  font-size: 14px;
  flex: 1;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 12px;
  margin-top: 12px;
  text-align: left;
}

.copyright {
  margin: 0 0 4px 0;
  font-size: 13px;
  opacity: 0.9;
}

.created-by {
  margin: 0;
  font-size: 12px;
  opacity: 0.8;
}

/* Responsive Design */
/* 데스크톱: 3열 (1200px 이상) */
@media (min-width: 1200px) {
  .camp-cards {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* 태블릿: 2열 (768px ~ 1199px) */
@media (min-width: 768px) and (max-width: 1199px) {
  .camp-cards {
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
  }
}

/* 모바일: 1열 (767px 이하) */
@media (max-width: 767px) {
  .header {
    padding: 15px 20px;
  }
  
  .brand {
    font-size: 20px;
  }
  
  .admin-btn {
    padding: 10px 20px;
    font-size: 14px;
  }
  
  .banner {
    margin-bottom: 20px;
  }
  
  .banner-image {
    height: 250px;
  }
  
  .banner-title {
    font-size: 32px;
    margin-bottom: 12px;
  }
  
  .banner-subtitle {
    font-size: 16px;
  }
  
  .recruiting-section {
    padding: 20px;
  }
  
  .camp-cards {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .camp-card {
    padding: 20px;
  }
  
  .label {
    min-width: 70px;
    font-size: 14px;
  }
  
  .value {
    font-size: 13px;
  }
  
  .footer {
    padding: 20px 20px 12px 20px;
    margin-top: 30px;
  }
  
  .footer-info {
    gap: 6px;
  }
  
  .info-item {
    flex-direction: column;
    gap: 2px;
  }
  
  .info-label {
    min-width: auto;
    font-size: 13px;
  }
  
  .info-text {
    font-size: 13px;
  }
  
  .footer-bottom {
    padding-top: 10px;
    margin-top: 10px;
  }
  
  .copyright {
    font-size: 11px;
    margin-bottom: 3px;
  }
  
  .created-by {
    font-size: 10px;
  }
}
</style>

