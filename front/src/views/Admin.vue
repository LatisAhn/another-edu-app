<template>
  <div class="admin">
    <!-- Header -->
    <header class="header">
      <div class="brand">어나더에듀</div>
      <button class="exit-btn" @click="goBack">나가기</button>
    </header>

    <!-- Main Banner Image Settings -->
    <section class="banner-settings">
      <h2 class="section-title">메인 배너 이미지 설정</h2>
      <div class="banner-slots">
        <div 
          v-for="(slot, index) in bannerSlots" 
          :key="index" 
          class="banner-slot"
        >
          <div class="slot-placeholder">
            <svg viewBox="0 0 100 60" width="60" height="36">
              <path d="M10 50 L30 20 L50 50 Z" fill="none" stroke="#ff6b35" stroke-width="2"/>
              <path d="M40 50 L60 15 L80 50 Z" fill="none" stroke="#ff6b35" stroke-width="2"/>
              <circle cx="75" cy="15" r="8" fill="none" stroke="#ff6b35" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <button class="add-btn" @click="addBannerSlot">추가</button>
      </div>
    </section>

    <!-- Camp Management -->
    <section class="camp-management">
      <div class="section-header">
        <h2 class="section-title">모집 캠프 관리</h2>
        <button class="save-btn" @click="saveCamp">저장</button>
      </div>
      
      <div class="management-panel">
        <!-- Camp List -->
        <div class="camp-list">
          <h3>캠프 목록</h3>
          <div 
            v-for="camp in camps" 
            :key="camp.id"
            class="camp-item"
            :class="{ active: selectedCamp?.id === camp.id }"
          >
            <span class="camp-name" @click="selectCamp(camp)">{{ camp.name }}</span>
            <button 
              class="delete-btn" 
              @click.stop="deleteCamp(camp)"
              :title="`${camp.name} 삭제`"
            >
              ✕
            </button>
          </div>
        </div>

        <!-- Camp Details -->
        <div class="camp-details">
          <h3>캠프 상세 정보</h3>
          <div v-if="selectedCamp" class="detail-form">
            <div class="form-group">
              <label>이름</label>
              <input v-model="selectedCamp.name" type="text" />
            </div>
            <div class="form-group">
              <label>지역</label>
              <input v-model="selectedCamp.location" type="text" />
            </div>
            <div class="form-group">
              <label>대상</label>
              <input v-model="selectedCamp.target" type="text" />
            </div>
            <div class="form-group">
              <label>기간</label>
              <input v-model="selectedCamp.period" type="text" />
            </div>
            <div class="form-group">
              <label>숙박</label>
              <input v-model="selectedCamp.accommodation" type="text" />
            </div>
            <div class="form-group">
              <label>가격</label>
              <input v-model="selectedCamp.price" type="text" />
            </div>
            <div class="form-group">
              <label>컨설턴트</label>
              <input v-model="selectedCamp.consultant" type="text" />
            </div>
            <div class="form-group">
              <label>링크</label>
              <input v-model="selectedCamp.link" type="text" />
            </div>
            <div class="form-group">
              <label>이미지</label>
              <div class="image-input-group">
                <input v-model="selectedCamp.imageUrl" type="text" placeholder="/images/camps/example.png" />
                <label class="file-select-btn" for="detail-file-input">파일 선택</label>
                <input 
                  id="detail-file-input" 
                  type="file" 
                  accept="image/*" 
                  style="display: none;"
                  @change="handleDetailImageSelect"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- New Camp Registration -->
    <section class="new-camp-registration">
      <div class="section-header">
        <h2 class="section-title">신규 캠프 등록</h2>
        <button class="register-btn" @click="registerNewCamp">등록</button>
      </div>
      
      <div class="registration-form">
        <div class="form-group">
          <label>이름</label>
          <input v-model="newCamp.name" type="text" />
        </div>
        <div class="form-group">
          <label>지역</label>
          <input v-model="newCamp.location" type="text" />
        </div>
        <div class="form-group">
          <label>대상</label>
          <input v-model="newCamp.target" type="text" />
        </div>
        <div class="form-group">
          <label>기간</label>
          <input v-model="newCamp.period" type="text" />
        </div>
        <div class="form-group">
          <label>숙박</label>
          <input v-model="newCamp.accommodation" type="text" />
        </div>
        <div class="form-group">
          <label>가격</label>
          <input v-model="newCamp.price" type="text" />
        </div>
        <div class="form-group">
          <label>컨설턴트</label>
          <input v-model="newCamp.consultant" type="text" />
        </div>
        <div class="form-group">
          <label>링크</label>
          <input v-model="newCamp.link" type="text" />
        </div>
        <div class="form-group">
          <label>이미지</label>
          <div class="image-input-group">
            <input v-model="newCamp.imageUrl" type="text" placeholder="/images/camps/example.png" />
            <label class="file-select-btn" for="new-file-input">파일 선택</label>
            <input 
              id="new-file-input" 
              type="file" 
              accept="image/*" 
              style="display: none;"
              @change="handleNewImageSelect"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import campService from '../services/campService.js'
import uploadService from '../services/uploadService.js'

export default {
  name: 'Admin',
  data() {
    return {
      bannerSlots: [1, 2, 3, 4],
      selectedCamp: null,
      camps: [],
      newCamp: {
        name: '',
        location: '',
        target: '',
        period: '',
        accommodation: '',
        price: '',
        consultant: '',
        link: '',
        imageUrl: ''
      },
      loading: false,
      error: null
    }
  },
  async mounted() {
    await this.loadCamps()
  },
  methods: {
    async loadCamps() {
      try {
        this.loading = true
        this.error = null
        const response = await campService.getAllCamps({ status: 'active' })
        
        if (response.success) {
          // API 응답의 image_url을 imageUrl로 변환
          this.camps = response.data.map(camp => ({
            ...camp,
            imageUrl: camp.image_url
          }))
          
          // 첫 번째 캠프를 기본 선택
          if (this.camps.length > 0) {
            this.selectedCamp = { ...this.camps[0] }
          }
        }
      } catch (error) {
        this.error = '캠프 정보를 불러오는데 실패했습니다.'
        console.error('캠프 로드 실패:', error)
      } finally {
        this.loading = false
      }
    },
    goBack() {
      this.$router.push('/')
    },
    addBannerSlot() {
      this.bannerSlots.push(this.bannerSlots.length + 1)
    },
    selectCamp(camp) {
      this.selectedCamp = { ...camp }
    },
    async handleDetailImageSelect(event) {
      const file = event.target.files[0]
      if (file) {
        try {
          // 파일 업로드
          const response = await uploadService.uploadImage(file)
          
          if (response.success) {
            // 업로드된 이미지 경로 설정
            this.selectedCamp.imageUrl = response.data.imagePath
            alert(`✅ 이미지가 업로드되었습니다!\n파일명: ${response.data.fileName}`)
          }
        } catch (error) {
          alert('❌ 이미지 업로드에 실패했습니다.')
          console.error('이미지 업로드 실패:', error)
        }
      }
    },
    async handleNewImageSelect(event) {
      const file = event.target.files[0]
      if (file) {
        try {
          // 파일 업로드
          const response = await uploadService.uploadImage(file)
          
          if (response.success) {
            // 업로드된 이미지 경로 설정
            this.newCamp.imageUrl = response.data.imagePath
            alert(`✅ 이미지가 업로드되었습니다!\n파일명: ${response.data.fileName}`)
          }
        } catch (error) {
          alert('❌ 이미지 업로드에 실패했습니다.')
          console.error('이미지 업로드 실패:', error)
        }
      }
    },
    async deleteCamp(camp) {
      if (confirm(`'${camp.name}' 캠프를 정말 삭제하시겠습니까?\n\n이 작업은 되돌릴 수 없습니다.`)) {
        try {
          const response = await campService.deleteCamp(camp.id)
          
          if (response.success) {
            alert(`'${camp.name}' 캠프가 삭제되었습니다.`)
            
            // 목록 새로고침
            await this.loadCamps()
          }
        } catch (error) {
          alert('캠프 삭제에 실패했습니다.')
          console.error('캠프 삭제 실패:', error)
        }
      }
    },
    async saveCamp() {
      if (this.selectedCamp) {
        try {
          // imageUrl을 image_url로 변환
          const campData = {
            name: this.selectedCamp.name,
            location: this.selectedCamp.location,
            target: this.selectedCamp.target,
            period: this.selectedCamp.period,
            accommodation: this.selectedCamp.accommodation,
            price: this.selectedCamp.price,
            consultant: this.selectedCamp.consultant,
            link: this.selectedCamp.link,
            imageUrl: this.selectedCamp.imageUrl,
            status: this.selectedCamp.status || 'active'
          }
          
          const response = await campService.updateCamp(this.selectedCamp.id, campData)
          
          if (response.success) {
            alert('캠프 정보가 저장되었습니다.')
            
            // 목록 새로고침
            await this.loadCamps()
          }
        } catch (error) {
          alert('캠프 정보 저장에 실패했습니다.')
          console.error('캠프 저장 실패:', error)
        }
      }
    },
    async registerNewCamp() {
      if (this.newCamp.name && this.newCamp.target) {
        try {
          const response = await campService.createCamp(this.newCamp)
          
          if (response.success) {
            // 폼 초기화
            this.newCamp = {
              name: '',
              location: '',
              target: '',
              period: '',
              accommodation: '',
              price: '',
              consultant: '',
              link: '',
              imageUrl: ''
            }
            
            alert('새 캠프가 등록되었습니다. 캠프 안내 페이지로 이동합니다.')
            
            // 캠프 안내 페이지로 이동
            this.$router.push('/')
          }
        } catch (error) {
          alert('캠프 등록에 실패했습니다.')
          console.error('캠프 등록 실패:', error)
        }
      } else {
        alert('캠프명과 대상을 입력해주세요.')
      }
    }
  }
}
</script>

<style scoped>
.admin {
  min-height: 100vh;
  background-color: #f8fafc;
  color: #1f2937;
  font-family: 'Arial', sans-serif;
  padding: 0 40px 40px 40px;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  margin: 0 -40px 30px -40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-bottom: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.brand {
  font-size: 24px;
  font-weight: bold;
  color: #ffffff;
}

.exit-btn {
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

.exit-btn:hover {
  background-color: white;
  color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
}

/* Sections */
.banner-settings,
.camp-management,
.new-camp-registration {
  background-color: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.section-title {
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 20px 0;
}

/* Banner Settings */
.banner-slots {
  display: flex;
  gap: 20px;
  align-items: center;
}

.banner-slot {
  width: 100px;
  height: 60px;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f9fafb;
}

.slot-placeholder {
  opacity: 0.5;
}

.add-btn {
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-btn:hover {
  background-color: #2563eb;
}

/* Camp Management */
.management-panel {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 30px;
}

.camp-list h3,
.camp-details h3 {
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e5e7eb;
}

.camp-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 15px;
  margin-bottom: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  background-color: #f9fafb;
  border: 2px solid transparent;
}

.camp-item:hover {
  background-color: #f3f4f6;
}

.camp-item.active {
  background-color: #dbeafe;
  border-color: #3b82f6;
}

.camp-name {
  flex: 1;
  cursor: pointer;
  color: #1f2937;
}

.camp-item.active .camp-name {
  color: #1e40af;
  font-weight: 600;
}

.delete-btn {
  background-color: transparent;
  color: #ef4444;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.delete-btn:hover {
  background-color: #fee2e2;
  color: #dc2626;
  transform: scale(1.1);
}

.delete-btn:active {
  transform: scale(0.95);
}

.detail-form,
.registration-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
}

.form-group label {
  font-weight: 600;
  color: #374151;
  min-width: 60px;
  flex-shrink: 0;
}

.form-group input,
.form-group textarea {
  flex: 1;
  padding: 12px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Image Input Group */
.image-input-group {
  flex: 1;
  display: flex;
  gap: 8px;
  align-items: center;
}

.image-input-group input[type="text"] {
  flex: 1;
}

.file-select-btn {
  background-color: #6b7280;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  margin: 0;
}

.file-select-btn:hover {
  background-color: #4b5563;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(107, 114, 128, 0.3);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.form-group:has(textarea) {
  align-items: flex-start;
}

/* Buttons */
.save-btn,
.register-btn {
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

.save-btn:hover,
.register-btn:hover {
  background-color: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

/* Responsive Design */
@media (max-width: 768px) {
  .admin {
    padding: 0 20px 20px 20px;
  }
  
  .header {
    padding: 15px 20px;
    margin: 0 -20px 20px -20px;
  }
  
  .brand {
    font-size: 20px;
  }
  
  .exit-btn {
    padding: 10px 20px;
    font-size: 14px;
  }
  
  .banner-settings,
  .camp-management,
  .new-camp-registration {
    padding: 20px;
  }
  
  .section-title {
    font-size: 20px;
  }
  
  .management-panel {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .banner-slots {
    flex-wrap: wrap;
  }
  
  .banner-slot {
    width: 80px;
    height: 48px;
  }
  
  .form-group {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .form-group label {
    min-width: auto;
  }
  
  .form-group:has(textarea) {
    align-items: stretch;
  }
}
</style>

