# 🌐 프론트엔드 Render 배포 가이드

## ✅ 배포 준비 완료 확인

### 1. 코드 수정 필요 사항: 없음! ✅

모든 코드가 이미 배포 준비되어 있습니다:
- ✅ API 연동 완료 (axios + campService)
- ✅ 환경 변수 사용 (`VITE_API_URL`)
- ✅ 이미지 업로드 기능 추가
- ✅ 빌드 설정 완료
- ✅ 빌드 테스트 통과

### 2. 빌드 테스트 결과
```
✓ 85 modules transformed
dist/index.html                   0.46 kB
dist/assets/index-xxx.css        12.14 kB
dist/assets/index-xxx.js        138.88 kB
✓ built in 459ms
```

---

## 🚀 Render 배포 과정 (10분)

### 사전 준비
- [ ] GitHub에 코드 푸시 완료
- [ ] 백엔드가 Render에 배포됨 (https://another-edu-app.onrender.com)
- [ ] 백엔드 API 정상 작동 확인

---

## 📝 Step 1: Render Static Site 생성 (5분)

### 1.1 Render Dashboard 접속
1. https://dashboard.render.com 로그인
2. 상단 **"New +"** 버튼 클릭
3. **"Static Site"** 선택

### 1.2 GitHub 저장소 연결
1. **"Connect a repository"** 클릭
2. GitHub 계정 연결 (처음이면)
3. 저장소 선택: `GoHaeU`
4. **"Connect"** 클릭

### 1.3 서비스 설정

**Name** (서비스 이름):
```
another-edu-app-frontend
```

**Branch** (브랜치):
```
main
```
(또는 `master` - 사용 중인 브랜치 선택)

**Root Directory** ⚠️ 중요:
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

**Auto-Deploy**:
```
Yes (체크)
```
→ Git push 시 자동 재배포

---

## 🔧 Step 2: 환경 변수 설정 (2분)

### 2.1 환경 변수 추가

페이지 아래 **"Environment Variables"** 섹션에서:

1. **"Add Environment Variable"** 클릭
2. 다음 정보 입력:

```
Key:   VITE_API_URL
Value: https://another-edu-app.onrender.com/api
```

⚠️ **중요**: 백엔드의 실제 URL을 정확히 입력하세요!

### 2.2 백엔드 URL 확인

Render Dashboard에서 백엔드 서비스 URL 확인:
```
Dashboard → 백엔드 서비스 → Settings 탭 → URL 복사
```

---

## 🎯 Step 3: 배포 시작 (5분)

### 3.1 배포 실행
1. 모든 설정 확인
2. **"Create Static Site"** 버튼 클릭
3. 배포 진행 상황 모니터링

### 3.2 배포 로그 확인
```
Installing dependencies...
  ✓ npm packages installed

Building...
  ✓ vite build completed
  ✓ 85 modules transformed
  ✓ dist/ directory created

Publishing...
  ✓ Files uploaded to CDN

Deploy successful!
  ✓ Site is live
```

### 3.3 배포 완료 확인
- **Status**: "Live" 표시
- **URL**: `https://another-edu-app-frontend.onrender.com`

---

## 🔄 Step 4: 백엔드 CORS 업데이트 (3분)

### 4.1 백엔드 환경 변수 수정

프론트엔드 URL이 확정되면:

1. Render Dashboard → **백엔드 서비스** 클릭
2. **"Environment"** 탭으로 이동
3. `FRONTEND_URL` 찾아서 수정:
   ```
   FRONTEND_URL=https://another-edu-app-frontend.onrender.com
   ```
4. **"Save Changes"** 클릭
5. 자동 재배포 시작 (1-2분 대기)

---

## ✅ Step 5: 최종 테스트 (5분)

### 5.1 프론트엔드 접속
```
https://another-edu-app-frontend.onrender.com
```

### 5.2 캠프 안내 페이지 테스트
- [ ] 캠프 카드 3개 표시됨
- [ ] 이미지 로딩됨
- [ ] 히어로 이미지 표시됨
- [ ] 캠프 카드 클릭 시 링크 열림
- [ ] Footer 정보 표시

### 5.3 관리자 페이지 테스트
```
https://another-edu-app-frontend.onrender.com/admin
```

- [ ] 캠프 목록 3개 표시
- [ ] 캠프 선택 시 상세 정보 표시
- [ ] 정보 수정 → 저장 → 반영 확인
- [ ] 신규 캠프 등록 → 표시 확인
- [ ] 파일 선택 버튼으로 이미지 업로드
- [ ] 캠프 삭제 → 제거 확인

### 5.4 브라우저 개발자 도구 (F12)

**Console 탭**:
- [ ] 에러 메시지 없음
- [ ] API 호출 성공 로그

**Network 탭**:
- [ ] `GET /api/camps` → Status 200
- [ ] Response에 JSON 데이터
- [ ] CORS 오류 없음

---

## 📋 배포 설정 요약

### Render Static Site 설정

| 항목 | 값 |
|------|-----|
| **Name** | `another-edu-app-frontend` |
| **Branch** | `main` |
| **Root Directory** | `front` ⚠️ 중요 |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |
| **Auto-Deploy** | Yes |

### 환경 변수

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://another-edu-app.onrender.com/api` |

---

## 🔄 재배포 방법

### 코드 수정 후 자동 재배포

```bash
cd /Users/denny.ahn/Documents/CursorTest/GoHaeU

# 변경사항 커밋
git add .
git commit -m "Update frontend"
git push origin main
```

→ Render가 자동으로 재배포 (3-5분)

### 수동 재배포

1. Render Dashboard → 프론트엔드 서비스
2. **"Manual Deploy"** 탭
3. **"Deploy latest commit"** 클릭

---

## ⚠️ 주의사항

### 1. Root Directory 설정 필수
```
Root Directory: front
```
이 설정이 없으면 빌드 실패!

### 2. 백엔드 URL 정확히 입력
```
VITE_API_URL=https://another-edu-app.onrender.com/api
```
끝에 `/api` 포함 필수!

### 3. 이미지 파일 포함 확인
```
front/public/images/
├── camps/
│   ├── hochiminh.png
│   ├── efriends.png
│   ├── nhatrang.png
│   └── pukuok.png
└── banners/
    └── main01.png
```

이 파일들이 Git에 커밋되어 있어야 배포 시 포함됨!

---

## 🐛 문제 해결

### 문제 1: 빌드 실패
**Render Logs 확인**:
```
npm ERR! ...
```

**일반적 원인**:
- Root Directory 잘못 설정
- package.json 오류
- 의존성 문제

**해결**:
```bash
# 로컬에서 빌드 테스트
cd front
rm -rf node_modules dist
npm install
npm run build
```

### 문제 2: API 연결 실패
**브라우저 Console**:
```
Network Error
CORS Error
```

**확인**:
- `VITE_API_URL` 환경 변수 확인
- 백엔드 서버 실행 중인지 확인
- 백엔드 `FRONTEND_URL` 설정 확인

### 문제 3: 이미지 표시 안됨
**원인**: 이미지 파일이 Git에 커밋 안됨

**해결**:
```bash
git add front/public/images/
git commit -m "Add camp images"
git push origin main
```

---

## 📊 배포 정보

### Static Site 특징
- ✅ **무료 플랜** - 비용 없음
- ✅ **무제한 대역폭** - 트래픽 제한 없음
- ✅ **글로벌 CDN** - 전세계 빠른 로딩
- ✅ **자동 SSL** - HTTPS 무료
- ✅ **슬립 모드 없음** - 항상 빠른 응답

### 예상 시간
- 첫 배포: 5-7분
- 재배포: 3-5분
- 빌드 시간: ~30초

---

## 🎯 배포 체크리스트

### 배포 전 준비
- [x] 빌드 테스트 통과
- [x] .env.production 파일 생성
- [x] 이미지 파일 Git에 포함
- [ ] GitHub에 최신 코드 푸시
- [ ] 백엔드 배포 완료

### Render 설정
- [ ] Static Site 생성
- [ ] Root Directory: `front` 설정
- [ ] Build Command 확인
- [ ] Publish Directory: `dist` 설정
- [ ] 환경 변수 `VITE_API_URL` 추가

### 배포 후
- [ ] Status: Live 확인
- [ ] URL 접속 테스트
- [ ] 캠프 목록 표시 확인
- [ ] 관리자 페이지 작동 확인
- [ ] 백엔드 CORS 업데이트
- [ ] 모든 기능 테스트

---

## 🚀 지금 배포하기

### 1. GitHub 푸시
```bash
cd /Users/denny.ahn/Documents/CursorTest/GoHaeU

# 상태 확인
git status

# 모든 변경사항 추가
git add .

# 커밋
git commit -m "Ready for Render deployment with image upload feature"

# 푸시
git push origin main
```

### 2. Render.com 접속
```
https://dashboard.render.com
```

### 3. Static Site 생성
- **New +** → **Static Site**
- GitHub 저장소 연결
- 위에서 설명한 설정 입력
- **Create Static Site** 클릭

### 4. 배포 완료 대기 (5분)

### 5. 백엔드 CORS 업데이트
- 백엔드 서비스 → Environment
- `FRONTEND_URL` 수정
- Save Changes

---

## 📱 배포 후 URL

### 예상 URL
```
프론트엔드: https://another-edu-app-frontend.onrender.com
관리자:     https://another-edu-app-frontend.onrender.com/admin
```

---

## 🎨 배포될 내용

### 페이지
1. **캠프 안내** (/)
   - 히어로 이미지
   - 캠프 카드 (3열 레이아웃)
   - Footer

2. **관리자** (/admin)
   - 메인 배너 이미지 설정
   - 모집 캠프 관리
   - 신규 캠프 등록 (이미지 업로드 포함)

### 기능
- ✅ 캠프 조회 (Render DB)
- ✅ 캠프 등록 (이미지 자동 업로드)
- ✅ 캠프 수정
- ✅ 캠프 삭제
- ✅ 반응형 디자인 (3열/2열/1열)

---

## 💡 배포 팁

### 환경 변수 관리
- 로컬: `.env.development` (localhost:3000)
- 배포: Render Dashboard에서 설정

### 이미지 파일
- `front/public/images/` 폴더의 모든 파일이 배포됨
- Git에 커밋되어 있어야 함
- 총 용량 확인 (권장: 10MB 이하)

### 빌드 최적화
```bash
# 프로덕션 빌드 미리보기
cd front
npm run build
npm run preview
# http://localhost:4173 에서 확인
```

---

## 🔐 보안 체크

### Git 커밋 전 확인
```bash
# .env 파일이 무시되는지 확인
git status

# .env.production은 커밋됨 (백엔드 URL만 포함, 민감정보 없음)
# .env는 커밋 안됨 (.gitignore에 포함)
```

---

## 📖 상세 문서

- **FRONTEND_DEPLOY.md** - 스크린샷 포함 상세 가이드
- **DEPLOY_STEPS.md** - 전체 배포 순서
- **DEPLOYMENT_GUIDE.md** - 완전한 배포 문서
- **TROUBLESHOOTING.md** - 문제 해결

---

## ⏱️ 배포 소요 시간

| 단계 | 시간 |
|------|------|
| GitHub 푸시 | 1분 |
| Render 설정 | 3분 |
| 빌드 및 배포 | 5분 |
| CORS 업데이트 | 2분 |
| 테스트 | 3분 |
| **합계** | **14분** |

---

## 🎉 배포 완료 시

### 예상 결과
```
✅ 프론트엔드: https://another-edu-app-frontend.onrender.com
✅ 캠프 카드 표시
✅ 이미지 로딩
✅ 관리자 기능 작동
✅ API 연동 정상
```

### 공유하기
- 사용자: 프론트엔드 URL
- 관리자: `/admin` 페이지 URL

---

## 🎊 준비 완료!

**코드 수정 없이 바로 배포 가능합니다!**

1. GitHub에 푸시
2. Render.com에서 Static Site 생성
3. 10분 후 배포 완료!

**배포 시작하세요! 🚀✨**
