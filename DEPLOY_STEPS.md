# 🚀 Render.com 배포 순서 (간단 가이드)

## ✅ 사전 준비

```bash
# 1. GitHub에 코드 업로드
git add .
git commit -m "Ready for deployment"
git push origin main
```

---

## 📝 배포 순서 (반드시 이 순서대로!)

### 1️⃣ PostgreSQL 데이터베이스 생성 (5분)

1. https://render.com 로그인
2. **New +** → **PostgreSQL** 선택
3. 설정:
   - Name: `another-edu-db`
   - Database: `another_edu`
   - Region: **Singapore**
   - Plan: **Free**
4. **Create Database** 클릭
5. ⚠️ **Internal Database URL 복사해두기**

#### 데이터베이스 초기화
```bash
# 로컬 터미널에서
psql [복사한_Internal_Database_URL]

# 연결되면 SQL 실행:
\i /path/to/server/init.sql
```

---

### 2️⃣ 백엔드 배포 (10분)

1. Render Dashboard → **New +** → **Web Service**
2. GitHub 저장소 연결
3. 설정:
   - Name: `another-edu-backend`
   - Region: **Singapore** (DB와 동일)
   - Root Directory: `server`
   - Runtime: **Node**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: **Free**

4. **Environment 탭**에서 환경 변수 추가:
   ```
   PORT=3000
   DB_HOST=[1단계에서_복사한_호스트]
   DB_PORT=5432
   DB_NAME=another_edu
   DB_USER=[1단계에서_생성된_유저]
   DB_PASSWORD=[1단계에서_생성된_비밀번호]
   NODE_ENV=production
   FRONTEND_URL=https://another-edu-frontend.onrender.com
   ```

5. **Create Web Service** 클릭
6. 배포 완료까지 대기 (5-10분)
7. ✅ 배포된 URL 확인: `https://another-edu-backend.onrender.com`
8. 테스트: `https://another-edu-backend.onrender.com/api/camps`

---

### 3️⃣ 프론트엔드 배포 (5분)

1. Render Dashboard → **New +** → **Static Site**
2. 동일한 GitHub 저장소 선택
3. 설정:
   - Name: `another-edu-frontend`
   - Branch: `main`
   - Root Directory: `front`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`

4. **Environment 탭**에서 환경 변수 추가:
   ```
   VITE_API_URL=https://another-edu-backend.onrender.com/api
   ```

5. **Create Static Site** 클릭
6. 배포 완료까지 대기 (3-5분)
7. ✅ 배포된 URL 확인: `https://another-edu-frontend.onrender.com`

---

### 4️⃣ CORS 설정 업데이트 (2분)

프론트엔드 URL이 확정되면:

1. 백엔드 서비스로 돌아가기
2. **Environment 탭** 열기
3. `FRONTEND_URL` 값을 실제 프론트엔드 URL로 수정:
   ```
   FRONTEND_URL=https://another-edu-frontend.onrender.com
   ```
4. 저장하면 자동으로 재배포됨

---

## ✅ 배포 완료 확인

### 1. 프론트엔드 접속
```
https://another-edu-frontend.onrender.com
```
- 캠프 카드 3개 표시되는지 확인

### 2. 관리자 페이지
```
https://another-edu-frontend.onrender.com/admin
```
- 캠프 목록 표시 확인
- 수정/삭제 테스트

### 3. 새 캠프 등록
- 신규 캠프 등록 폼 작성
- 등록 버튼 클릭
- 캠프 안내 페이지에서 확인

---

## ⚠️ 중요한 주의사항

### 무료 플랜 제약
- 백엔드: **15분 비활성 시 슬립 모드**
  - 첫 요청 시 50초 지연
  - 해결: 유료 플랜 또는 주기적 요청

- 데이터베이스: **90일 후 만료**
  - 백업 필요
  - 또는 유료 플랜 고려

### URL 업데이트 필요
배포 후 실제 URL이 확정되면:
1. 백엔드 `FRONTEND_URL` 업데이트
2. 프론트엔드 `VITE_API_URL` 업데이트 (이미 설정됨)

---

## 🐛 문제 발생 시

### 백엔드 연결 실패
- 백엔드 로그 확인: Render Dashboard → Logs
- 데이터베이스 연결 정보 재확인

### CORS 오류
- 브라우저 콘솔에 CORS 에러 표시됨
- 백엔드 `FRONTEND_URL` 환경 변수 확인

### API 호출 실패
- Network 탭에서 실제 요청 URL 확인
- `VITE_API_URL`이 올바른지 확인

---

## 📊 배포 시간 예상

| 단계 | 소요 시간 |
|------|-----------|
| 1. 데이터베이스 | 5분 |
| 2. 백엔드 | 10분 |
| 3. 프론트엔드 | 5분 |
| 4. CORS 업데이트 | 2분 |
| **총 시간** | **약 22분** |

---

## 🎯 다음 단계

배포 완료 후:
1. ✅ URL을 사용자/고객에게 공유
2. ✅ 관리자 페이지 URL 내부 공유
3. ✅ 정기적으로 백업 수행
4. ✅ 모니터링 설정 (선택사항)

---

## 💡 배포 팁

### Git 푸시할 때
```bash
git add .
git commit -m "Update config for production"
git push
# Render가 자동으로 재배포함
```

### 환경 변수만 변경
- Render Dashboard에서 직접 수정
- 저장하면 자동 재배포

### 롤백이 필요하면
- Render Dashboard → Deploy 탭
- 이전 배포 선택 → "Rollback to this deploy"

---

**상세 가이드는 `DEPLOYMENT_GUIDE.md` 참고**
