# ⚡ 빠른 시작 가이드

## 🏠 로컬 개발 환경

### 백엔드 실행
```bash
cd server
npm install
npm start
```
→ http://localhost:3000

### 프론트엔드 실행
```bash
cd front
npm install
npm run dev
```
→ http://localhost:5173

---

## 🚀 Render.com 배포 (22분)

### 1단계: 데이터베이스 (5분) 🗄️
```
Render.com → New + → PostgreSQL
├─ Name: another-edu-db
├─ Database: another_edu
├─ Region: Singapore
└─ Plan: Free
→ Internal URL 저장!
```

### 2단계: 백엔드 (10분) 🖥️
```
Render.com → New + → Web Service
├─ Root Directory: server
├─ Build: npm install
├─ Start: npm start
└─ Environment Variables:
    ├─ DB_HOST=...
    ├─ DB_USER=...
    ├─ DB_PASSWORD=...
    ├─ DB_NAME=another_edu
    ├─ NODE_ENV=production
    └─ FRONTEND_URL=https://another-edu-frontend.onrender.com
```

### 3단계: 프론트엔드 (5분) 🌐
```
Render.com → New + → Static Site
├─ Root Directory: front
├─ Build: npm install && npm run build
├─ Publish: dist
└─ Environment Variables:
    └─ VITE_API_URL=https://another-edu-backend.onrender.com/api
```

### 4단계: CORS 업데이트 (2분) 🔄
```
백엔드 서비스 → Environment
└─ FRONTEND_URL을 실제 프론트엔드 URL로 수정
```

---

## ✅ 체크리스트

### 배포 전
- [ ] GitHub에 코드 푸시
- [ ] `.gitignore` 설정 확인
- [ ] 로컬에서 빌드 테스트

### 배포 중
- [ ] PostgreSQL 생성 완료
- [ ] init.sql 실행 완료
- [ ] 백엔드 배포 완료
- [ ] 프론트엔드 배포 완료
- [ ] CORS 설정 완료

### 배포 후
- [ ] 프론트엔드 접속 확인
- [ ] 캠프 목록 표시 확인
- [ ] 관리자 기능 테스트
- [ ] URL 공유

---

## 📁 주요 파일

| 파일 | 용도 |
|------|------|
| `DEPLOYMENT_GUIDE.md` | 상세 배포 가이드 |
| `DEPLOY_STEPS.md` | 간단 배포 순서 |
| `INTEGRATION_GUIDE.md` | 프론트-백 통합 가이드 |
| `server/README.md` | 백엔드 개발 가이드 |
| `front/README.md` | 프론트엔드 개발 가이드 |

---

## 🆘 문제 해결

| 문제 | 해결 |
|------|------|
| 백엔드 연결 실패 | Logs 확인, DB URL 재확인 |
| CORS 오류 | FRONTEND_URL 확인 |
| 빌드 실패 | Build logs 확인 |
| API 404 | 백엔드 URL 확인 |

자세한 내용은 `DEPLOYMENT_GUIDE.md` 참고!

---

## 🎉 완료!

배포가 완료되면:
- 🌐 프론트엔드: https://another-edu-frontend.onrender.com
- 🖥️ 백엔드: https://another-edu-backend.onrender.com
- 🗄️ 데이터베이스: PostgreSQL (Render)
