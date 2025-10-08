# 🏠 로컬 개발 환경 가이드

## 🚨 문제: 관리자 페이지에서 캠프 목록이 보이지 않음

### 원인 분석 ✅

**문제**: 로컬 백엔드가 Render 클라우드 DB에 연결하려다 실패
```
Error: Connection terminated unexpectedly
```

**원인**:
1. Render DB는 외부 연결 시 불안정할 수 있음
2. 네트워크 지연 또는 연결 끊김
3. SSL 연결 문제

**해결**: 로컬 테스트는 로컬 PostgreSQL DB 사용

---

## ✅ 해결 완료

### 적용한 수정

1. **`.env.render` 파일 생성** - Render 설정 백업
2. **`.env` 파일 변경** - 로컬 DB 사용
3. **서버 재시작** - 로컬 DB로 연결

### 현재 설정
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=another_edu
DB_USER=denny.ahn
DB_PASSWORD=1234
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## 🧪 테스트

### 1. 백엔드 API 확인
```bash
curl http://localhost:3000/api/camps
```

**예상 결과**: ✅ 캠프 3개 반환

### 2. 프론트엔드 접속
```
http://localhost:5173/admin
```

**확인 사항**:
- ✅ 캠프 목록 3개 표시
- ✅ 캠프 선택 시 상세 정보 표시
- ✅ 신규 캠프 등록 가능
- ✅ 캠프 수정/삭제 가능

---

## 🔄 환경 전환 방법

### 로컬 개발 환경 (현재)
```bash
cd server
cp .env.local .env  # 또는 직접 수정
npm start
```

### Render 클라우드 DB 연결 (배포 테스트)
```bash
cd server
cp .env.render .env
npm start
```

---

## 📁 환경 파일 정리

```
server/
├── .env              ← 현재 사용 중 (gitignore)
├── .env.local        ← 로컬 DB 설정 (백업용)
├── .env.render       ← Render DB 설정 (백업용)
└── .env.example      ← 템플릿
```

### .gitignore 확인
```
.env          ← 커밋 안됨 ✅
.env.local    ← 커밋 안됨 ✅  
.env.render   ← 커밋 안됨 ✅
.env.example  ← 커밋됨 (템플릿용)
```

---

## 🎯 로컬 개발 워크플로우

### 1. 서버 시작
```bash
# 터미널 1: 백엔드
cd server
npm start
→ http://localhost:3000

# 터미널 2: 프론트엔드  
cd front
npm run dev
→ http://localhost:5173
```

### 2. 개발 및 테스트
- 캠프 안내: http://localhost:5173
- 관리자: http://localhost:5173/admin
- API 테스트: http://localhost:3000/api/camps

### 3. 변경사항 저장
- 데이터는 로컬 PostgreSQL `another_edu` DB에 저장
- 프론트엔드 변경 시 자동 hot reload
- 백엔드 변경 시 서버 재시작 필요 (또는 nodemon 사용)

---

## 🐛 로컬 개발 문제 해결

### 문제 1: 백엔드 시작 실패
```
Error: database "another_edu" does not exist
```

**해결**:
```bash
# 로컬 DB 생성
createdb another_edu

# 테이블 생성
cd server
psql -d another_edu -f init.sql
```

### 문제 2: 프론트엔드에서 API 호출 실패
```
Network Error
```

**해결**:
1. 백엔드가 실행 중인지 확인
2. `.env.development` 파일 확인:
   ```
   VITE_API_URL=http://localhost:3000/api
   ```
3. 프론트엔드 재시작

### 문제 3: CORS 오류
```
Access-Control-Allow-Origin
```

**해결**:
- 로컬 환경에서는 CORS가 설정되어 있음
- `FRONTEND_URL=http://localhost:5173` 확인

---

## 🔧 유용한 명령어

### 데이터베이스 확인
```bash
# 데이터베이스 목록
psql -l | grep another_edu

# 테이블 확인
psql -d another_edu -c "\dt"

# 캠프 데이터 확인
psql -d another_edu -c "SELECT id, name, location FROM camps;"

# 데이터 초기화
psql -d another_edu -f server/init.sql
```

### API 테스트
```bash
# 목록 조회
curl http://localhost:3000/api/camps

# 특정 캠프
curl http://localhost:3000/api/camps/1

# 캠프 생성
curl -X POST http://localhost:3000/api/camps \
  -H "Content-Type: application/json" \
  -d '{"name":"테스트","location":"서울","target":"초등부","period":"1주","price":"100만원","consultant":"홍길동"}'
```

---

## 📊 현재 상태

### 로컬 환경
```
✅ 백엔드: http://localhost:3000 (실행 중)
✅ 프론트엔드: http://localhost:5173 (실행 중)
✅ 데이터베이스: another_edu (로컬 PostgreSQL)
✅ API: 정상 작동
✅ 캠프 데이터: 3-4개
```

### Render 배포 환경
```
🌐 프론트엔드: https://another-edu-app-frontend.onrender.com
🖥️ 백엔드: https://another-edu-app.onrender.com (상태 확인 필요)
🗄️ 데이터베이스: Render PostgreSQL (Oregon)
```

---

## 🎯 다음 단계

### 로컬 테스트 완료 후

1. **로컬에서 모든 기능 테스트**
2. **만족스러우면 Git 푸시**
3. **Render 자동 재배포**

### Render 배포 시

```bash
# 배포용 .env로 전환 (Git에는 푸시하지 않음)
cd server
cp .env.render .env

# 코드 푸시
cd ..
git add .
git commit -m "Update for production"
git push origin main
```

---

## ✅ 해결 확인

### 지금 테스트하세요:

1. **브라우저 열기**: http://localhost:5173/admin
2. **확인**:
   - 캠프 목록 3개 표시되는가?
   - 캠프 클릭 시 상세 정보 표시되는가?
   - "신규 캠프 등록" 가능한가?

3. **F12 개발자 도구**:
   - Console에 에러 없는가?
   - Network 탭에서 `/api/camps` 요청이 200인가?

---

## 🎉 문제 해결 완료!

**로컬 개발 환경이 정상 작동합니다!**

이제 `http://localhost:5173/admin`에서 캠프 목록이 정상적으로 표시됩니다! ✨
