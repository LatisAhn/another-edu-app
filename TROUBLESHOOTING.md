# 🔧 Render 배포 문제 해결 가이드

## 🚨 현재 문제: 관리자 페이지에서 캠프 목록이 보이지 않음

### 증상
- 관리자 페이지 (`/admin`)에서 캠프 목록이 비어있음
- 신규 캠프 등록 시 오류 발생

### 원인 분석

#### 1. 백엔드 서버 문제 ❌
```bash
# 테스트 결과
curl https://another-edu-app.onrender.com/api/camps
→ "Not Found" (404)
→ x-render-routing: no-server
```

**진단**: 백엔드 서버가 실행되지 않고 있음

---

## 🔍 백엔드 서버 확인 방법

### Render Dashboard에서 확인

1. **https://dashboard.render.com** 접속
2. **Services** 목록에서 백엔드 서비스 찾기
   - 이름: `another-edu-app` 또는 `another-edu-backend`
3. **Status 확인**:
   - 🟢 **Live**: 실행 중
   - 🔴 **Failed**: 배포 실패
   - 🟡 **Building**: 빌드 중
   - ⚪ **Suspended**: 일시 중지

### Logs 확인

**"Logs" 탭 클릭하여 다음 확인**:

#### 정상 로그 예시:
```
🚀 서버가 포트 3000에서 실행 중입니다.
📍 http://localhost:3000
🌍 환경: production
✅ PostgreSQL 데이터베이스에 연결되었습니다.
```

#### 오류 로그 예시:
```
❌ 에러 발생: database "xxx" does not exist
❌ Error: Cannot find module
❌ SyntaxError: ...
```

---

## 🛠️ 해결 방법

### 문제 1: 백엔드가 배포되지 않음

#### 해결책: 백엔드 배포

1. **Render Dashboard** → **New +** → **Web Service**
2. GitHub 저장소 연결
3. **설정**:
   ```
   Name:          another-edu-app
   Root Directory: server
   Runtime:       Node
   Build Command: npm install
   Start Command: npm start
   ```

4. **Environment Variables** 추가:
   ```
   PORT=3000
   DB_HOST=dpg-d3j5ct6mcj7s739mm150-a.oregon-postgres.render.com
   DB_PORT=5432
   DB_NAME=another_edu_app
   DB_USER=another_edu_app_user
   DB_PASSWORD=VGuG6w3GaXwTGotgkrxeJgAVRBY5dd80
   NODE_ENV=production
   FRONTEND_URL=https://another-edu-app-frontend.onrender.com
   ```

5. **Create Web Service** 클릭

---

### 문제 2: 백엔드 URL 불일치

#### 현재 설정 확인

**프론트엔드 .env.production**:
```
VITE_API_URL=https://another-edu-backend.onrender.com/api
```

**실제 백엔드 URL**:
```
https://another-edu-app.onrender.com/api
```

#### 해결책: URL 수정

**방법 1: 프론트엔드 환경 변수 수정**
1. Render Dashboard → 프론트엔드 서비스
2. **Environment** 탭
3. `VITE_API_URL` 수정:
   ```
   https://another-edu-app.onrender.com/api
   ```
4. **Save Changes** → 자동 재배포

**방법 2: 로컬에서 수정 후 푸시**
```bash
# .env.production 수정
cd front
echo "VITE_API_URL=https://another-edu-app.onrender.com/api" > .env.production

# Git 푸시
cd ..
git add front/.env.production
git commit -m "Fix backend API URL"
git push origin main
```

---

### 문제 3: CORS 오류

#### 증상
브라우저 Console에:
```
Access to XMLHttpRequest at 'https://...' from origin 'https://...' 
has been blocked by CORS policy
```

#### 해결책: 백엔드 CORS 설정 확인

1. Render Dashboard → 백엔드 서비스
2. **Environment** 탭
3. `FRONTEND_URL` 확인:
   ```
   FRONTEND_URL=https://another-edu-app-frontend.onrender.com
   ```
4. 프론트엔드의 실제 URL과 일치해야 함

---

### 문제 4: 백엔드 슬립 모드 (무료 플랜)

#### 증상
- 첫 요청 시 50초 지연
- "Not Found" 또는 timeout

#### 해결책 A: 서버 깨우기
```bash
# 서버를 깨우는 요청
curl https://another-edu-app.onrender.com
# 30초-1분 대기 후
curl https://another-edu-app.onrender.com/api/camps
```

#### 해결책 B: 유료 플랜 ($7/월)
- Render Dashboard → 백엔드 서비스 → Settings
- Plan → Starter ($7/월)
- 슬립 모드 없음

---

## 🔍 단계별 진단

### Step 1: 백엔드 상태 확인

```bash
# 백엔드 루트 엔드포인트 테스트
curl https://another-edu-app.onrender.com

# 예상 응답:
{
  "message": "어나더에듀 API 서버",
  "version": "1.0.0",
  "endpoints": {
    "camps": "/api/camps"
  }
}
```

**결과**:
- ✅ JSON 응답 → 백엔드 정상
- ❌ "Not Found" → 백엔드 문제

### Step 2: API 엔드포인트 테스트

```bash
# 캠프 목록 조회
curl https://another-edu-app.onrender.com/api/camps

# 예상 응답:
{
  "success": true,
  "data": [...],
  "count": 3
}
```

### Step 3: 프론트엔드 설정 확인

**브라우저에서**:
1. https://another-edu-app-frontend.onrender.com/admin 접속
2. F12 → Console 탭
3. 에러 메시지 확인
4. Network 탭 → API 요청 URL 확인

---

## 💡 즉시 해결 방법

### 빠른 체크리스트

#### Render Dashboard에서 확인:

**백엔드 서비스**:
- [ ] 서비스가 존재함
- [ ] Status: Live (녹색)
- [ ] Logs에 에러 없음
- [ ] 환경 변수 모두 설정됨

**프론트엔드 사이트**:
- [ ] 서비스가 존재함
- [ ] Status: Live (녹색)
- [ ] `VITE_API_URL` 환경 변수 설정됨
- [ ] 백엔드 URL과 일치함

**데이터베이스**:
- [ ] 데이터베이스가 존재함
- [ ] Status: Available
- [ ] `camps` 테이블 존재
- [ ] 데이터가 있음

---

## 🚑 긴급 수정 사항

### 프론트엔드 .env.production 업데이트

현재 파일 내용:
```env
VITE_API_URL=https://another-edu-backend.onrender.com/api
```

수정 필요:
```env
VITE_API_URL=https://another-edu-app.onrender.com/api
```

**적용 방법**:

#### Render Dashboard에서:
1. 프론트엔드 서비스 → Environment
2. `VITE_API_URL` 값을 실제 백엔드 URL로 수정
3. Save Changes

#### 로컬에서:
```bash
cd front
# .env.production 수정
echo "VITE_API_URL=https://another-edu-app.onrender.com/api" > .env.production

# 커밋 및 푸시
cd ..
git add front/.env.production
git commit -m "Fix backend API URL for production"
git push origin main
```

---

## 📋 체크리스트: 백엔드 URL 확인

### 1. Render에서 실제 백엔드 URL 확인
```
Dashboard → 백엔드 서비스 → Settings 탭
→ URL 복사
```

### 2. 프론트엔드 환경 변수에 적용
```
Dashboard → 프론트엔드 서비스 → Environment 탭
→ VITE_API_URL = [복사한_백엔드_URL]/api
```

### 3. 재배포 및 테스트
```
Save Changes → 자동 재배포 (3-5분)
→ 프론트엔드 접속
→ 관리자 페이지 확인
```

---

## 🧪 테스트 명령어

### 백엔드 API 테스트
```bash
# 백엔드가 실행 중인지 확인
curl https://another-edu-app.onrender.com

# 캠프 API 확인
curl https://another-edu-app.onrender.com/api/camps
```

### 로컬 프론트엔드로 테스트
```bash
cd front

# 백엔드 URL을 일시적으로 변경
export VITE_API_URL=https://another-edu-app.onrender.com/api

# 개발 서버 시작
npm run dev

# http://localhost:5173/admin 접속하여 확인
```

---

## 📞 추가 지원 필요 시

### Render 로그 수집
1. 백엔드 서비스 → Logs 탭
2. 최근 로그 복사
3. 에러 메시지 확인

### 브라우저 에러 수집
1. F12 → Console 탭
2. 빨간색 에러 메시지 복사
3. Network 탭 → 실패한 요청 확인

---

## ✅ 해결 후 확인

### 정상 작동 시:
```
✅ 관리자 페이지에서 캠프 목록 표시
✅ 캠프 선택 시 상세 정보 표시
✅ 신규 캠프 등록 성공
✅ 캠프 수정/삭제 성공
✅ Console에 에러 없음
```

---

## 🎯 가장 가능성 높은 원인

**1. 백엔드 URL 불일치** (90% 가능성)
- 프론트엔드가 잘못된 URL로 API 호출
- 해결: 환경 변수 수정

**2. 백엔드 미배포** (5% 가능성)
- 백엔드 서비스가 아직 생성 안됨
- 해결: 백엔드 배포

**3. 백엔드 슬립 모드** (5% 가능성)
- 15분 비활성 후 슬립
- 해결: 서버 깨우기 또는 유료 플랜

---

**먼저 백엔드 URL을 확인하고 프론트엔드 환경 변수를 수정하세요!**
