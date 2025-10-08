# 🔧 관리자 페이지 캠프 목록 문제 해결

## 🚨 문제
관리자 페이지에서 캠프 목록이 보이지 않음

## ✅ 해결 방법

### 원인
프론트엔드가 잘못된 백엔드 URL로 API 호출 중

### 수정 완료
`.env.production` 파일 업데이트:
```
VITE_API_URL=https://another-edu-app.onrender.com/api
```

---

## 🚀 적용 방법

### 방법 1: Git 푸시 (권장)

```bash
cd /Users/denny.ahn/Documents/CursorTest/GoHaeU

git add front/.env.production
git commit -m "Fix backend API URL for production"
git push origin main
```

→ Render가 자동으로 재배포 (3-5분)

### 방법 2: Render Dashboard에서 직접

1. https://dashboard.render.com 접속
2. 프론트엔드 서비스 (`another-edu-app-frontend`) 클릭
3. **Environment** 탭
4. `VITE_API_URL` 찾아서 수정:
   ```
   https://another-edu-app.onrender.com/api
   ```
5. **Save Changes** 클릭
6. 자동 재배포 (3-5분)

---

## ⚠️ 추가 확인 필요

### 백엔드 서버 상태

Render Dashboard에서 백엔드 서비스 상태 확인:

#### Status가 "Live"가 아니면:

1. **Logs** 탭 확인
2. 빌드 오류 또는 시작 오류 확인
3. 환경 변수 누락 확인

#### 일반적인 문제:

**문제 A: 데이터베이스 연결 실패**
```
error: database "xxx" does not exist
```
**해결**: 
- Environment 변수의 DB 정보 확인
- PostgreSQL 데이터베이스가 생성되었는지 확인

**문제 B: 환경 변수 누락**
```
Error: Required environment variable not set
```
**해결**:
- 모든 필수 환경 변수 추가
- DB_HOST, DB_USER, DB_PASSWORD 등

**문제 C: 빌드 실패**
```
npm ERR! ...
```
**해결**:
- Root Directory: `server` 확인
- Build Command: `npm install` 확인
- Start Command: `npm start` 확인

---

## 🧪 테스트 방법

### 1. 백엔드 API 직접 테스트

```bash
# 백엔드가 실행 중인지 확인
curl https://another-edu-app.onrender.com

# 캠프 API 테스트
curl https://another-edu-app.onrender.com/api/camps
```

**예상 응답**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "TAS 국제학교",
      ...
    }
  ],
  "count": 3
}
```

### 2. 프론트엔드 재배포 확인

재배포 완료 후:
1. https://another-edu-app-frontend.onrender.com/admin 접속
2. F12 → Network 탭
3. `camps` 요청 확인
4. Status 200 확인
5. Response에 데이터 확인

---

## 📋 체크리스트

### 백엔드 서비스
- [ ] Render에 백엔드 서비스 존재
- [ ] Status: Live
- [ ] URL: `https://another-edu-app.onrender.com`
- [ ] `/api/camps` 응답 정상

### 프론트엔드 설정
- [ ] `VITE_API_URL` = `https://another-edu-app.onrender.com/api`
- [ ] 환경 변수 저장 완료
- [ ] 재배포 완료

### CORS 설정
- [ ] 백엔드 `FRONTEND_URL` = 프론트엔드 실제 URL
- [ ] Console에 CORS 오류 없음

---

## ⏱️ 예상 수정 시간

- 환경 변수 수정: 1분
- 재배포 대기: 3-5분
- 테스트: 2분
- **총 시간**: 약 6-8분

---

## ✅ 해결 완료 시

### 정상 작동:
```
✅ 관리자 페이지에 캠프 목록 3-4개 표시
✅ 캠프 클릭 시 상세 정보 표시
✅ 새 캠프 등록 성공
✅ 캠프 수정/삭제 성공
```

---

## 🆘 여전히 안 되면

1. **Render Dashboard** → **백엔드 서비스** → **Logs**
   - 최근 에러 로그 확인
   
2. **브라우저** → **F12** → **Console**
   - 에러 메시지 확인
   
3. **백엔드 서비스 재시작**:
   - Dashboard → Manual Deploy → Deploy latest commit

---

**문제 해결 후 다시 테스트해주세요!** 🔧✨
