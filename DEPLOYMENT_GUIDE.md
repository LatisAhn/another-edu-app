# Render.com 배포 가이드

어나더에듀 프로젝트를 Render.com에 배포하는 단계별 가이드입니다.

## 📋 배포 순서

```
1단계: 데이터베이스 (PostgreSQL) 생성
   ↓
2단계: 백엔드 (Express.js) 배포
   ↓
3단계: 프론트엔드 (Vue.js) 배포
   ↓
4단계: 연동 및 테스트
```

---

## 🗄️ 1단계: PostgreSQL 데이터베이스 배포

### 1.1 Render 대시보드 접속
1. https://render.com 접속 및 로그인
2. Dashboard로 이동

### 1.2 PostgreSQL 데이터베이스 생성
1. 상단 **"New +"** 버튼 클릭
2. **"PostgreSQL"** 선택
3. 다음 정보 입력:

   - **Name**: `another-edu-db`
   - **Database**: `another_edu`
   - **User**: `another_edu_user` (자동 생성됨)
   - **Region**: 가장 가까운 지역 선택 (예: Singapore)
   - **PostgreSQL Version**: 15 또는 최신 버전
   - **Plan**: Free (무료 플랜)

4. **"Create Database"** 클릭

### 1.3 데이터베이스 연결 정보 저장
생성 후 표시되는 정보를 메모하세요:

- **Internal Database URL**: 백엔드에서 사용
- **External Database URL**: 외부 접속용
- **PSQL Command**: 터미널 접속용

예시:
```
Internal Database URL:
postgres://another_edu_user:password@dpg-xxx-a.singapore-postgres.render.com/another_edu

External Database URL:
postgres://another_edu_user:password@dpg-xxx-a.singapore-postgres.render.com/another_edu?ssl=true
```

### 1.4 데이터베이스 초기화
두 가지 방법 중 선택:

#### 방법 1: Render 대시보드에서 직접
1. 데이터베이스 상세 페이지에서 **"Connect"** 탭 클릭
2. **"PSQL Command"** 복사
3. 로컬 터미널에서 실행:
   ```bash
   # PSQL Command 붙여넣기
   psql postgres://another_edu_user:password@...
   ```
4. SQL 명령어 실행:
   ```sql
   \i /Users/denny.ahn/Documents/CursorTest/GoHaeU/server/init.sql
   ```

#### 방법 2: SQL 파일 직접 실행
1. `init.sql` 파일 내용을 복사
2. Render 대시보드의 데이터베이스 페이지에서 "Connect" 버튼
3. Web Shell 또는 PSQL로 연결
4. SQL 내용 붙여넣기 및 실행

---

## 🖥️ 2단계: 백엔드 (Express.js) 배포

### 2.1 백엔드 배포 준비

#### Git 저장소 확인
Render는 Git 저장소에서 배포합니다. GitHub, GitLab, Bitbucket 지원.

```bash
cd /Users/denny.ahn/Documents/CursorTest/GoHaeU
git init
git add .
git commit -m "Initial commit: Another Edu project"
# GitHub에 푸시
```

### 2.2 백엔드 Web Service 생성
1. Render Dashboard에서 **"New +"** 클릭
2. **"Web Service"** 선택
3. Git 저장소 연결
4. 다음 정보 입력:

   **기본 설정**:
   - **Name**: `another-edu-backend`
   - **Region**: 데이터베이스와 동일한 지역
   - **Branch**: `main` 또는 `master`
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

   **고급 설정**:
   - **Plan**: Free
   - **Auto-Deploy**: Yes (Git push 시 자동 배포)

### 2.3 환경 변수 설정
**"Environment"** 탭에서 다음 환경 변수 추가:

```
PORT=3000
DB_HOST=dpg-xxx-a.singapore-postgres.render.com
DB_PORT=5432
DB_NAME=another_edu
DB_USER=another_edu_user
DB_PASSWORD=생성된_비밀번호
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.onrender.com
```

⚠️ **중요**: `DB_HOST`, `DB_USER`, `DB_PASSWORD`는 1단계에서 생성한 데이터베이스의 정보 사용

### 2.4 배포 및 확인
1. **"Create Web Service"** 클릭
2. 배포 로그 확인 (5-10분 소요)
3. 배포 완료 후 URL 확인:
   ```
   https://another-edu-backend.onrender.com
   ```
4. 브라우저에서 접속:
   ```
   https://another-edu-backend.onrender.com/api/camps
   ```
5. JSON 응답 확인

---

## 🌐 3단계: 프론트엔드 (Vue.js) 배포

### 3.1 프론트엔드 API URL 설정

#### 환경 변수 파일 생성
`front/.env.production` 파일 생성:
```env
VITE_API_URL=https://another-edu-backend.onrender.com/api
```

#### API 설정 수정
`front/src/services/api.js` 파일 수정:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
```

### 3.2 빌드 스크립트 생성
`front/package.json`의 scripts에 추가 (이미 있을 수 있음):
```json
{
  "scripts": {
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 3.3 Static Site 생성
1. Render Dashboard에서 **"New +"** 클릭
2. **"Static Site"** 선택
3. Git 저장소 연결 (백엔드와 동일)
4. 다음 정보 입력:

   **기본 설정**:
   - **Name**: `another-edu-frontend`
   - **Branch**: `main` 또는 `master`
   - **Root Directory**: `front`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

   **고급 설정**:
   - **Auto-Deploy**: Yes

### 3.4 환경 변수 설정
**"Environment"** 탭에서:
```
VITE_API_URL=https://another-edu-backend.onrender.com/api
```

### 3.5 배포 및 확인
1. **"Create Static Site"** 클릭
2. 배포 로그 확인
3. 배포 완료 후 URL 확인:
   ```
   https://another-edu-frontend.onrender.com
   ```
4. 브라우저에서 접속 및 테스트

---

## 🔄 4단계: 백엔드 CORS 업데이트

프론트엔드 URL이 확정되면 백엔드 환경 변수를 업데이트해야 합니다.

### 4.1 백엔드 환경 변수 수정
Render 대시보드 > 백엔드 서비스 > **"Environment"** 탭:

```
FRONTEND_URL=https://another-edu-frontend.onrender.com
```

### 4.2 서비스 재배포
- 환경 변수 변경 후 자동으로 재배포됨
- 또는 **"Manual Deploy"** > **"Deploy latest commit"** 클릭

---

## ✅ 5단계: 최종 테스트

### 5.1 프론트엔드 접속
```
https://another-edu-frontend.onrender.com
```

### 5.2 기능 테스트
1. ✅ 캠프 목록 표시 확인
2. ✅ 캠프 카드 클릭 → 링크 열기
3. ✅ 관리자 페이지 접속
4. ✅ 캠프 수정 → 저장 → 반영 확인
5. ✅ 새 캠프 등록 → 표시 확인
6. ✅ 캠프 삭제 → 제거 확인

### 5.3 브라우저 개발자 도구 확인
- Network 탭에서 API 호출 확인
- Console에 에러 없는지 확인

---

## 📝 배포 전 체크리스트

### 백엔드 준비사항
- [x] `server/.gitignore` 설정 (.env 포함)
- [x] `server/.env.example` 파일 존재
- [x] `package.json`에 `"type": "module"` 설정
- [x] `server.js`에 올바른 시작 스크립트
- [ ] 프로덕션 로그 레벨 설정
- [x] CORS 설정 완료

### 프론트엔드 준비사항
- [x] `front/.gitignore` 설정 (node_modules 포함)
- [ ] `front/.env.production` 파일 생성
- [ ] API URL 환경 변수로 분리
- [x] 빌드 명령어 확인 (`vite build`)
- [x] 빌드 출력 디렉토리 확인 (`dist`)

### 데이터베이스 준비사항
- [x] `init.sql` 스크립트 준비
- [x] 초기 데이터 포함
- [x] 인덱스 생성 스크립트 포함

---

## 🔧 배포 후 설정

### 이미지 파일 처리
프론트엔드의 `/public/images/` 폴더는 자동으로 배포됩니다.
이미지 경로는 그대로 유지:
```
/images/camps/hochimin.png
/images/banners/main01.png
```

### 백엔드 헬스 체크
```bash
curl https://another-edu-backend.onrender.com
```

### API 테스트
```bash
curl https://another-edu-backend.onrender.com/api/camps
```

---

## ⚠️ 주의사항

### Render.com 무료 플랜 제약
1. **백엔드 Web Service**:
   - 15분 동안 요청이 없으면 슬립 모드
   - 첫 요청 시 50초 정도 지연 (콜드 스타트)
   - 월 750시간 무료

2. **PostgreSQL Database**:
   - 90일 후 만료 (무료 플랜)
   - 1GB 스토리지
   - 자동 백업 없음

3. **Static Site** (프론트엔드):
   - 완전 무료
   - CDN 지원
   - 무제한 대역폭

### 솔루션
- 유료 플랜 고려 ($7/월 - 슬립 모드 없음)
- 또는 cron-job.org로 주기적 요청 (서버 깨우기)

---

## 🐛 문제 해결

### 1. 백엔드 배포 실패
**로그 확인**: Render 대시보드 > Logs 탭

**일반적인 문제**:
- `package.json`의 `"type": "module"` 확인
- Build Command: `npm install`
- Start Command: `npm start`

### 2. 데이터베이스 연결 실패
- 환경 변수의 데이터베이스 URL 확인
- SSL 모드 확인 (Render는 SSL 필수)
- 데이터베이스가 같은 리전에 있는지 확인

### 3. CORS 오류
- 백엔드 환경 변수의 `FRONTEND_URL` 확인
- 프론트엔드의 실제 URL과 일치해야 함

### 4. 프론트엔드 API 호출 실패
- `front/.env.production`의 `VITE_API_URL` 확인
- 백엔드 URL이 올바른지 확인
- 네트워크 탭에서 실제 요청 URL 확인

---

## 📊 배포 비용 (무료 플랜 기준)

| 서비스 | 플랜 | 비용 | 제약사항 |
|--------|------|------|---------|
| PostgreSQL Database | Free | $0 | 90일 후 만료, 1GB |
| Backend Web Service | Free | $0 | 슬립 모드, 750시간/월 |
| Frontend Static Site | Free | $0 | 제약 없음 |
| **합계** | | **$0/월** | |

### 유료 플랜 권장 ($7/월)
- 백엔드 슬립 모드 없음
- 더 빠른 성능
- 더 많은 리소스

---

## 🚀 빠른 배포 체크리스트

### 배포 전 준비
- [ ] GitHub에 코드 푸시
- [ ] `.env` 파일이 `.gitignore`에 포함되어 있는지 확인
- [ ] `.env.example` 파일 존재 확인

### Render.com에서 배포
- [ ] PostgreSQL 데이터베이스 생성
- [ ] 데이터베이스 초기화 (init.sql 실행)
- [ ] 백엔드 Web Service 생성
- [ ] 백엔드 환경 변수 설정
- [ ] 프론트엔드 Static Site 생성
- [ ] 프론트엔드 환경 변수 설정
- [ ] 백엔드 CORS 업데이트 (프론트엔드 URL)

### 배포 후 확인
- [ ] 프론트엔드 접속 확인
- [ ] 캠프 목록 표시 확인
- [ ] 관리자 페이지 작동 확인
- [ ] CRUD 기능 모두 테스트

---

## 🔐 보안 권장사항

### 1. 환경 변수 관리
- ✅ 데이터베이스 비밀번호는 환경 변수로만
- ✅ `.env` 파일은 Git에 커밋하지 않음
- ✅ Render 대시보드에서만 환경 변수 설정

### 2. CORS 설정
- ✅ 특정 프론트엔드 URL만 허용
- ❌ `*` (모든 출처 허용) 사용 금지

### 3. 관리자 인증 (향후 구현)
- JWT 토큰 기반 인증
- 관리자 페이지 접근 제어

---

## 📖 추가 리소스

### Render.com 문서
- PostgreSQL: https://render.com/docs/databases
- Web Services: https://render.com/docs/web-services
- Static Sites: https://render.com/docs/static-sites
- Environment Variables: https://render.com/docs/environment-variables

### 유용한 명령어

```bash
# 로컬에서 프로덕션 빌드 테스트
cd front
npm run build
npm run preview

# 백엔드 로컬 테스트
cd server
NODE_ENV=production npm start

# 데이터베이스 백업
pg_dump -h dpg-xxx.render.com -U another_edu_user another_edu > backup.sql
```

---

## 🎯 예상 배포 시간

- **데이터베이스 생성**: 2-3분
- **데이터베이스 초기화**: 1-2분
- **백엔드 배포**: 5-10분
- **프론트엔드 배포**: 3-5분
- **연동 및 테스트**: 5-10분

**총 소요 시간**: 약 20-30분

---

## ✅ 배포 완료 후

### 배포된 URL
- **프론트엔드**: https://another-edu-frontend.onrender.com
- **백엔드**: https://another-edu-backend.onrender.com
- **API**: https://another-edu-backend.onrender.com/api/camps

### 공유 및 사용
- 프론트엔드 URL을 사용자에게 공유
- 관리자 페이지: https://another-edu-frontend.onrender.com/admin
- 실시간으로 캠프 정보 관리 가능

### 모니터링
- Render 대시보드에서 로그 확인
- 서비스 상태 모니터링
- 에러 알림 설정 가능

---

## 🎊 축하합니다!

프론트엔드, 백엔드, 데이터베이스가 모두 Render.com에 배포되어
실제 서비스를 제공할 준비가 완료되었습니다! 🚀✨
