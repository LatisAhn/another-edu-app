# ⚡ 프론트엔드 Render 배포 (빠른 가이드)

## ✅ 코드 상태: 배포 준비 완료!

**추가 수정 불필요** - 모든 코드가 이미 준비되어 있습니다.

---

## 🚀 배포 3단계 (10분)

### 1️⃣ Render에서 Static Site 생성 (5분)

```
https://dashboard.render.com

New + → Static Site → GitHub 저장소 연결

설정:
┌─────────────────────┬──────────────────────────────┐
│ Name                │ another-edu-frontend         │
│ Branch              │ main                         │
│ Root Directory      │ front                        │
│ Build Command       │ npm install && npm run build │
│ Publish Directory   │ dist                         │
└─────────────────────┴──────────────────────────────┘

Environment Variables:
┌────────────────┬────────────────────────────────────────────┐
│ VITE_API_URL   │ https://another-edu-backend.onrender.com/api │
└────────────────┴────────────────────────────────────────────┘

→ Create Static Site 클릭
```

### 2️⃣ 배포 완료 확인 (2분)

```
배포 로그:
✓ Installing dependencies...
✓ Building...  
✓ Publishing...
✓ Live!

→ URL 확인: https://another-edu-frontend.onrender.com
→ 브라우저에서 접속 테스트
```

### 3️⃣ 백엔드 CORS 업데이트 (3분)

```
백엔드 서비스 → Environment 탭

FRONTEND_URL = https://another-edu-frontend.onrender.com

→ Save Changes
→ 자동 재배포 (1-2분)
```

---

## ✅ 테스트

### 필수 확인
- [ ] 캠프 카드 표시됨
- [ ] 이미지 로딩됨  
- [ ] 관리자 페이지 작동
- [ ] CRUD 기능 정상

### 브라우저 개발자 도구 (F12)
- Console: 에러 없음
- Network: API 호출 Status 200

---

## 🔄 재배포 방법

```bash
git add .
git commit -m "Update"
git push
```
→ Render가 자동으로 재배포 (3-5분)

---

## 🐛 문제 해결

| 문제 | 해결 |
|------|------|
| API 연결 실패 | 백엔드 URL 확인 |
| CORS 오류 | FRONTEND_URL 확인 |
| 빌드 실패 | Render Logs 확인 |
| 404 오류 | Root Directory 확인 |

---

## 📁 중요 파일

현재 설정:
- ✅ `src/services/api.js` - API URL 환경 변수 사용
- ✅ `.env.production` - 백엔드 URL 설정
- ✅ `package.json` - 빌드 스크립트 정상
- ✅ `public/images/` - 이미지 파일들

---

## 🎯 완료 URL

배포 완료 후:
```
프론트엔드: https://another-edu-frontend.onrender.com
관리자:     https://another-edu-frontend.onrender.com/admin
```

---

**상세 가이드: 상위 폴더의 `FRONTEND_DEPLOY.md` 참고**
