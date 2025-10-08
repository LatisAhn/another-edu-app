# 🌐 프론트엔드 Render 배포 가이드

## ✅ 배포 전 코드 확인

### 현재 상태
- ✅ API 연동: `services/api.js`, `services/campService.js`
- ✅ 환경 변수: `.env.production` 파일 존재
- ✅ 빌드 설정: `vite.config.js` 정상
- ✅ 라우터: Vue Router 설정 완료
- ✅ 의존성: axios 설치됨

### 코드 수정 필요 여부
**❌ 추가 수정 불필요!** 코드가 이미 배포 준비 완료 상태입니다.

---

## 🔧 배포 전 확인사항

### 1. 환경 변수 파일 확인
```bash
# .env.production 내용
VITE_API_URL=https://another-edu-backend.onrender.com/api
```

⚠️ **중요**: 백엔드를 먼저 배포한 후, 실제 백엔드 URL로 변경하세요!

### 2. 빌드 테스트
```bash
cd front
npm run build
```

예상 결과:
```
✓ 84 modules transformed.
dist/index.html                   0.46 kB
dist/assets/index-xxx.css        11.66 kB
dist/assets/index-xxx.js        137.32 kB
✓ built in 430ms
```

### 3. 로컬 프리뷰 테스트
```bash
npm run preview
```
→ http://localhost:4173 에서 프로덕션 빌드 미리보기

---

## 🚀 Render.com 배포 과정

### 📋 전제 조건
1. ✅ GitHub 저장소에 코드 푸시 완료
2. ✅ 백엔드가 이미 Render에 배포됨
3. ✅ 백엔드 URL 확인됨

---

### Step 1: Render Static Site 생성 (5분)

#### 1.1 Render Dashboard 접속
1. https://dashboard.render.com 로그인
2. 상단 **"New +"** 버튼 클릭
3. **"Static Site"** 선택

#### 1.2 저장소 연결
1. GitHub 저장소 선택
2. 저장소 권한 승인 (필요시)

#### 1.3 기본 설정
| 항목 | 값 |
|------|-----|
| **Name** | `another-edu-frontend` |
| **Branch** | `main` (또는 `master`) |
| **Root Directory** | `front` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |

⚠️ **중요**: Root Directory를 반드시 `front`로 설정!

#### 1.4 환경 변수 설정

**"Environment"** 섹션에서 **"Add Environment Variable"** 클릭:

```
Key:   VITE_API_URL
Value: https://another-edu-backend.onrender.com/api
```

⚠️ **주의**: 
- 백엔드를 먼저 배포한 경우: 실제 백엔드 URL 입력
- 백엔드를 아직 배포하지 않은 경우: 나중에 수정

#### 1.5 배포 시작
1. **"Create Static Site"** 버튼 클릭
2. 배포 로그 모니터링
3. 3-5분 대기

---

### Step 2: 배포 확인 (2분)

#### 2.1 배포 상태 확인
- **Status**: "Live" 표시 확인
- **Last Deploy**: 성공 표시 확인

#### 2.2 배포된 URL 확인
```
https://another-edu-frontend.onrender.com
```

Render가 자동으로 생성한 URL을 확인하세요.

#### 2.3 브라우저 테스트
1. 배포된 URL 접속
2. 캠프 카드 표시 확인
3. 개발자 도구 열기 (F12)
4. **Network** 탭 확인:
   - `/api/camps` 요청 확인
   - Status 200 확인
   - Response에 캠프 데이터 확인

---

### Step 3: CORS 설정 업데이트 (2분)

프론트엔드 URL이 확정되면 백엔드 CORS 설정을 업데이트해야 합니다.

#### 3.1 백엔드 서비스로 이동
1. Render Dashboard
2. 백엔드 서비스 (`another-edu-backend`) 선택

#### 3.2 환경 변수 수정
1. **"Environment"** 탭 클릭
2. `FRONTEND_URL` 찾기
3. 값을 실제 프론트엔드 URL로 변경:
   ```
   FRONTEND_URL=https://another-edu-frontend.onrender.com
   ```
4. **"Save Changes"** 클릭
5. 자동 재배포 시작 (1-2분)

---

### Step 4: 최종 테스트 (5분)

#### 4.1 캠프 안내 페이지
```
https://another-edu-frontend.onrender.com
```

**확인 사항**:
- [ ] 캠프 카드 3-4개 표시됨
- [ ] 이미지가 정상적으로 로드됨
- [ ] 캠프 카드 클릭 시 링크 열림
- [ ] 반응형 디자인 작동 (브라우저 크기 조절)

#### 4.2 관리자 페이지
```
https://another-edu-frontend.onrender.com/admin
```

**확인 사항**:
- [ ] 캠프 목록 표시
- [ ] 캠프 선택 시 상세 정보 표시
- [ ] 캠프 정보 수정 → 저장 → 반영 확인
- [ ] 새 캠프 등록 → 캠프 안내 페이지에 표시
- [ ] 캠프 삭제 → 목록에서 제거

#### 4.3 브라우저 개발자 도구
**Console 탭**:
- [ ] 에러 없음
- [ ] API 요청 성공 로그

**Network 탭**:
- [ ] `/api/camps` 요청 Status 200
- [ ] Response에 JSON 데이터
- [ ] CORS 오류 없음

---

## 🔄 배포 후 업데이트 방법

### 코드 수정 후 재배포

#### 방법 1: 자동 배포 (권장)
```bash
cd /Users/denny.ahn/Documents/CursorTest/GoHaeU
git add .
git commit -m "Update frontend"
git push origin main
```
→ Render가 자동으로 재배포 (3-5분)

#### 방법 2: 수동 배포
1. Render Dashboard → Frontend 서비스
2. **"Manual Deploy"** 탭
3. **"Deploy latest commit"** 클릭

### 환경 변수만 변경
1. Render Dashboard → Frontend 서비스
2. **"Environment"** 탭
3. 값 수정 → **"Save Changes"**
4. 자동 재배포

---

## 📁 프론트엔드 파일 구조

### 배포에 포함되는 파일
```
front/
├── public/               ✅ 정적 파일 (이미지 등)
│   └── images/
│       ├── camps/
│       └── banners/
├── src/                  ✅ 소스 코드
│   ├── views/           
│   ├── components/      
│   ├── services/        
│   ├── router/          
│   └── assets/          
├── index.html           ✅ HTML 진입점
├── package.json         ✅ 의존성
└── vite.config.js       ✅ 빌드 설정
```

### 배포에서 제외되는 파일 (.gitignore)
```
node_modules/            ❌ npm 패키지
dist/                    ❌ 로컬 빌드
.env.local              ❌ 로컬 환경 변수
```

---

## ⚡ 빠른 배포 명령어

```bash
# 1. 프로덕션 빌드 테스트
cd front
npm run build

# 2. 프리뷰 테스트
npm run preview

# 3. Git 푸시 (자동 배포)
cd ..
git add .
git commit -m "Deploy frontend to Render"
git push origin main
```

---

## 🐛 문제 해결

### 문제 1: 빌드 실패
**로그 확인**:
```
Render Dashboard → Logs 탭
```

**일반적 원인**:
- `package.json` 오류
- `vite.config.js` 설정 문제
- 의존성 버전 충돌

**해결**:
```bash
# 로컬에서 빌드 테스트
cd front
rm -rf node_modules
npm install
npm run build
```

### 문제 2: API 연결 실패
**증상**: 캠프 카드가 표시되지 않음

**확인**:
- 브라우저 Console에 CORS 오류?
- Network 탭에서 API 요청 Status?

**해결**:
1. 백엔드 `FRONTEND_URL` 환경 변수 확인
2. 프론트엔드 `VITE_API_URL` 환경 변수 확인
3. 백엔드 서버 실행 중인지 확인

### 문제 3: 이미지가 표시되지 않음
**원인**: `/public/images/` 폴더가 빌드에 포함되지 않음

**확인**:
```bash
cd front
npm run build
ls dist/images/
```

**해결**: Vite는 public 폴더를 자동으로 dist에 복사합니다.

### 문제 4: 404 Not Found
**원인**: Vue Router의 히스토리 모드

**해결**: Render는 자동으로 SPA 라우팅을 처리합니다.

---

## 📊 배포 정보

### Static Site 특징
- ✅ **무료 플랜**
- ✅ **무제한 대역폭**
- ✅ **글로벌 CDN**
- ✅ **자동 SSL 인증서**
- ✅ **슬립 모드 없음**

### 배포 시간
- 첫 배포: 5-7분
- 재배포: 3-5분

### 도메인
- 기본: `your-site-name.onrender.com`
- 커스텀 도메인 연결 가능 (유료)

---

## 🎯 배포 체크리스트

### 배포 전
- [x] API 연동 완료
- [x] 환경 변수 설정 (.env.production)
- [x] 빌드 테스트 통과
- [x] 백엔드 먼저 배포됨
- [x] 이미지 파일 확인

### Render 설정
- [ ] Static Site 생성
- [ ] Root Directory: `front`
- [ ] Build Command: `npm install && npm run build`
- [ ] Publish Directory: `dist`
- [ ] Environment: `VITE_API_URL` 설정

### 배포 후
- [ ] 프론트엔드 URL 접속
- [ ] 캠프 목록 표시 확인
- [ ] 관리자 페이지 작동 확인
- [ ] 백엔드 CORS 업데이트
- [ ] 모든 기능 테스트

---

## 📖 상세 단계별 가이드

### 1️⃣ Render Dashboard 접속
1. https://dashboard.render.com
2. 로그인

### 2️⃣ New Static Site
1. **New +** → **Static Site**
2. **Connect a repository** 클릭
3. GitHub 계정 연결 (처음이면)
4. 저장소 선택: `GoHaeU` (또는 저장소명)
5. **Connect** 클릭

### 3️⃣ 서비스 설정
**Name**: `another-edu-frontend` (원하는 이름)

**Branch**: `main` 선택

**Root Directory**: 
```
front
```

**Build Command**: 
```bash
npm install && npm run build
```

**Publish Directory**: 
```
dist
```

**Auto-Deploy**: `Yes` (Git push 시 자동 배포)

### 4️⃣ 환경 변수 추가
**Add Environment Variable** 클릭:

```
Key:   VITE_API_URL
Value: https://another-edu-backend.onrender.com/api
```

⚠️ **백엔드 URL을 실제 배포된 URL로 입력하세요!**

### 5️⃣ 배포 시작
1. **Create Static Site** 클릭
2. 배포 진행 상황 모니터링:
   ```
   Installing dependencies...
   Building...
   Publishing...
   Live!
   ```

### 6️⃣ 배포 완료
- **URL 복사**: 예) `https://another-edu-frontend.onrender.com`
- 브라우저에서 접속 테스트

---

## 🔄 백엔드 CORS 업데이트

### 프론트엔드 배포 완료 후 필수!

1. **백엔드 서비스**로 이동
2. **Environment** 탭 클릭
3. `FRONTEND_URL` 수정:
   ```
   https://another-edu-frontend.onrender.com
   ```
4. **Save Changes** → 자동 재배포

---

## 🧪 배포 테스트

### 기본 기능 테스트
```
✅ 캠프 안내 페이지 로드
✅ 캠프 카드 3-4개 표시
✅ 이미지 로딩
✅ 캠프 카드 클릭 → 링크 열기
✅ Footer 정보 표시
```

### 관리자 기능 테스트
```
✅ 관리자 버튼 클릭 → /admin 페이지
✅ 캠프 목록 표시
✅ 캠프 선택 → 상세 정보
✅ 정보 수정 → 저장 → 반영
✅ 신규 캠프 등록 → 표시
✅ 캠프 삭제 → 제거
✅ 나가기 버튼 → 홈으로
```

### 반응형 테스트
```
✅ 데스크톱 (1200px+): 3열
✅ 태블릿 (768-1199px): 2열
✅ 모바일 (767px-): 1열
```

### 개발자 도구 확인
**Console**:
```javascript
// 에러 없어야 함
```

**Network**:
```
GET /api/camps          Status: 200 ✅
PUT /api/camps/1        Status: 200 ✅
POST /api/camps         Status: 201 ✅
DELETE /api/camps/4     Status: 200 ✅
```

---

## 🎨 배포 후 최적화

### 이미지 최적화 (선택사항)
```bash
# ImageOptim, TinyPNG 등으로 이미지 압축
# front/public/images/ 폴더의 이미지들
```

### 캐싱 설정
Render Static Site는 자동으로:
- ✅ Gzip 압축
- ✅ CDN 캐싱
- ✅ HTTP/2 지원
- ✅ SSL 인증서

---

## 📱 모바일 테스트

### 크롬 개발자 도구
1. F12 → Device Toolbar 켜기
2. iPhone, iPad, Galaxy 등 테스트
3. 터치 이벤트 작동 확인

### 실제 기기
- 배포된 URL을 모바일에서 직접 접속
- 성능 및 반응속도 확인

---

## 🔗 커스텀 도메인 연결 (선택사항)

### Render에서 커스텀 도메인 설정
1. Frontend 서비스 → **Settings** 탭
2. **Custom Domain** 섹션
3. **Add Custom Domain** 클릭
4. 도메인 입력 (예: `www.another-edu.com`)
5. DNS 설정 안내에 따라 레코드 추가
6. SSL 인증서 자동 발급 (무료)

---

## 📋 완료 체크리스트

### Render 설정
- [ ] Static Site 생성 완료
- [ ] Root Directory: `front` 설정
- [ ] Build Command 확인
- [ ] Publish Directory: `dist` 설정
- [ ] 환경 변수 `VITE_API_URL` 추가
- [ ] 배포 성공 (Status: Live)

### 연동 확인
- [ ] 프론트엔드 URL 접속 성공
- [ ] 백엔드 API 호출 성공
- [ ] CORS 오류 없음
- [ ] 캠프 데이터 표시

### 기능 테스트
- [ ] 캠프 조회
- [ ] 캠프 생성
- [ ] 캠프 수정
- [ ] 캠프 삭제
- [ ] 이미지 표시
- [ ] 링크 작동

---

## 🎉 배포 완료!

### 배포된 URL
```
🌐 프론트엔드: https://another-edu-frontend.onrender.com
🖥️ 백엔드:     https://another-edu-backend.onrender.com
🗄️ 데이터베이스: Render PostgreSQL (Oregon)
```

### 공유하기
- 사용자에게 프론트엔드 URL 공유
- 관리자에게 `/admin` 페이지 URL 공유

### 모니터링
- Render Dashboard에서 실시간 로그 확인
- 에러 알림 설정 가능

---

## 💰 비용

### 무료 플랜 (현재)
- **Static Site**: $0/월
- **백엔드**: $0/월 (슬립 모드 있음)
- **데이터베이스**: $0/월 (90일 후 만료)

### 유료 플랜 권장 ($7/월)
- 백엔드 슬립 모드 제거
- 더 빠른 성능
- 안정적인 서비스

---

## 🆘 지원

### 문제 발생 시
1. Render Dashboard → Logs 확인
2. 브라우저 Console 확인
3. `DEPLOYMENT_GUIDE.md` 문제 해결 섹션
4. Render 공식 문서: https://render.com/docs

---

**배포 준비 완료! 위 단계를 따라하면 약 10분 내에 배포 완료됩니다!** 🚀✨
