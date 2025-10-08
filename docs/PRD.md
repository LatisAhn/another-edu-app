# 어나더에듀

## 1. 프로젝트 개요

### 1.1 프로젝트 명
어나더 에듀

### 1.2 프로젝트 목정
유치부에서 고등부까지 해외에서 영어를 공부할 수 있도록 전문 유학 컨설턴트 디자인한 프로그램을 게시하여 부모와 학생이 지역, 기간, 비용등을 선택하여 신청하고 참여 할 수 있다.
관리자는 신청 가능한 프로그램과 신청자를 관리할 수 있는 풀스택 웹 앱

### 1.3 개발 범위
- 캠프 화면 (캠프 선택, 신청 및 세부 설명 표시)
- 관리자 화면(캠프 생성, 캠프 게시여부 선택, 캠프 별 신청자 현황, 컨설턴트 등록 및 삭제) 
- 데이터를 생성/조회/수정/삭제할 수 있는 기능

### 2. 기술 스택
- 프런트엔드: HTML, CSS,  VueJS, 자바스크립트
- 백엔드: Node.js, Express
- 데이터베이스: PostgreSQL

## 4. 화면 구성 및 기능 명세

### 4.1 캠프안내 화면 (Camp Information Screen)

#### 4.1.1 헤더 영역
- **브랜드명**: 좌측 상단에 "어나더에듀" 표시
- **관리자 버튼**: 우측 상단에 "관리자" 버튼 배치
  - 클릭 시 관리자 화면으로 이동

#### 4.1.2 메인 배너 영역
- **배너 이미지**: 상단 중앙에 대형 배너 이미지 영역
- **이미지 대체 텍스트**: 캠프 관련 메인 이미지 표시
- **반응형 디자인**: 다양한 화면 크기에 대응

#### 4.1.3 모집중 섹션
- **섹션 제목**: "모집중" 텍스트로 섹션 구분
- **캠프 카드 레이아웃**: 3개의 캠프 프로그램을 카드 형태로 가로 배치

#### 4.1.4 캠프 카드 구성 요소
각 캠프 카드는 다음 정보를 포함:

**기본 정보**:
- 캠프 이미지 (상단)
- 캠프명 (제목)
- 지역 (Location)
- 대상 (Target Audience)
- 기간 (Period)
- 숙박 (Accommodation)
- 가격 (Price)
- 컨설턴트 (Consultant)

**캠프 카드 예시 데이터**:
1. **TAS 국제학교**
   - 지역: 베트남 호치민
   - 대상: 유치부, 초등부, 중고등부
   - 기간: 26/01/04 ~ 26/02/07 (5주)
   - 숙박: 레지던스 호텔 (5성)
   - 가격: $3,600 (2주 - 보호자1 + 자녀1)
   - 컨설턴트: 고원장

2. **이프렌즈 어학원**
   - 지역: 필리핀 세브
   - 대상: 주니어
   - 기간: 26/01/04 ~ 26/01/31 (4주)
   - 숙박: 알리시아 바닐라드 호텔 캠퍼스
   - 가격: 468만원 (4주 보호자1 + 자녀1)
   - 컨설턴트: 고원장

3. **나트랑 영어캠프**
   - 지역: 베트남 나트랑
   - 대상: 유치부, 초등부, 중등부
   - 기간: 25/09/28 ~ 25/10/11 (2주)
   - 숙박: 멜리아 빈펄 엠파이어 호텔 (5성)
   - 가격: $2,700 (2주기준 보호자1 + 자녀1)
   - 컨설턴트: 고원장

#### 4.1.5 디자인 가이드라인
- **색상**: 검은색 배경, 흰색 텍스트, 주황색 액센트
- **레이아웃**: 반응형 카드 디자인
- **타이포그래피**: 제목은 굵은 글씨, 세부정보는 일반 글씨
- **간격**: 카드 간 적절한 여백 유지

#### 4.1.6 상호작용 기능
- **카드 호버 효과**: 마우스 오버 시 카드 강조
- **반응형 레이아웃**: 화면 크기에 따른 카드 배치 조정
- **관리자 버튼**: 관리자 화면으로의 네비게이션

### 4.2 관리자 화면 (Admin Screen)

#### 4.2.1 헤더 영역
- **브랜드명**: 좌측 상단에 "어나더에듀" 표시
- **나가기 버튼**: 우측 상단에 "나가기" 버튼 배치
  - 클릭 시 캠프안내 화면으로 돌아가기

#### 4.2.2 메인 배너 이미지 설정 섹션
- **섹션 제목**: "메인 배너 이미지 설정"
- **이미지 슬롯**: 4개의 정사각형 이미지 플레이스홀더를 가로로 배치
  - 각 슬롯은 배너 이미지를 업로드할 수 있는 영역
  - 현재는 산 모양 아이콘으로 표시
- **추가 버튼**: 이미지 슬롯 우측에 "추가" 버튼 배치
  - 새로운 배너 이미지 슬롯 추가 기능

#### 4.2.3 모집 캠프 관리 섹션
- **섹션 제목**: "모집 캠프 관리"
- **저장 버튼**: 제목 우측에 "저장" 버튼 배치
  - 캠프 정보 수정사항 저장 기능

##### 4.2.3.1 캠프 목록 (좌측 패널)
- **캠프 목록**: 세로로 배치된 캠프명 리스트
- **선택 상태**: 현재 선택된 캠프는 녹색으로 하이라이트 표시
- **캠프 목록 예시**:
  - TAS 국제학교 (선택됨 - 녹색 표시)
  - 이프렌즈 어학원
  - 나트랑 영어캠프

##### 4.2.3.2 캠프 상세 정보 (우측 패널)
선택된 캠프의 상세 정보를 수정할 수 있는 입력 폼:

**입력 필드 구성**:
- **이름**: 캠프명 입력 (예: "TAS 국제학교")
- **대상**: 대상 연령대 입력 (예: "유치부, 초등부, 중고등부")
- **기간**: 캠프 기간 입력 (예: "26/01/04 ~ 26/02/07")
- **숙박**: 숙박 시설 정보 입력 (예: "레지던스 호텔 (5성)")
- **가격**: 캠프 가격 입력 (예: "$3,600")
- **컨설턴트**: 담당 컨설턴트 입력 (예: "고원장")
- **설명**: 캠프 상세 설명을 위한 멀티라인 텍스트 영역

#### 4.2.4 신규 캠프 등록 섹션
- **섹션 제목**: "신규 캠프 등록"
- **등록 버튼**: 제목 우측에 "등록" 버튼 배치
  - 새 캠프 정보 등록 기능

##### 4.2.4.1 신규 캠프 입력 폼
캠프 상세 정보와 동일한 구조의 입력 폼:

**입력 필드 구성**:
- **이름**: 새 캠프명 입력 필드 (빈 상태)
- **대상**: 대상 연령대 입력 필드 (빈 상태)
- **기간**: 캠프 기간 입력 필드 (빈 상태)
- **숙박**: 숙박 시설 정보 입력 필드 (빈 상태)
- **가격**: 캠프 가격 입력 필드 (빈 상태)
- **컨설턴트**: 담당 컨설턴트 입력 필드 (빈 상태)
- **설명**: 캠프 상세 설명을 위한 멀티라인 텍스트 영역 (빈 상태)

#### 4.2.5 관리자 화면 기능 명세
- **캠프 선택**: 좌측 목록에서 캠프 클릭 시 우측에 해당 캠프 정보 표시
- **캠프 정보 수정**: 우측 패널에서 기존 캠프 정보 수정 가능
- **캠프 정보 저장**: "저장" 버튼으로 수정된 캠프 정보 저장
- **신규 캠프 등록**: 하단 폼에서 새 캠프 정보 입력 후 "등록" 버튼으로 추가
- **배너 이미지 관리**: 상단에서 메인 배너 이미지 업로드 및 관리
- **화면 이동**: "나가기" 버튼으로 캠프안내 화면으로 복귀

#### 4.2.6 디자인 가이드라인
- **레이아웃**: 3단 구조 (배너 설정, 캠프 관리, 신규 등록)
- **패널 구조**: 캠프 관리 섹션은 좌우 분할 레이아웃
- **입력 폼**: 라벨-입력필드 쌍으로 구성
- **버튼 배치**: 각 섹션 제목 우측에 주요 액션 버튼 배치
- **상태 표시**: 선택된 캠프는 색상으로 구분 표시

## 5. 기본 사항
- 프런트엔드와 백엔드를 따로 개발
- 기본적인 웹 기술만 사용
- 관리자는 인증을 통해 관리 화면으로 진입 가능하며, 일반 사용자의 로그인 및 결제 기능은 필요 없음
- 캠프는 '접수중', '국가', '컨설턴트' 에 따라 다양하게 있음

---

## 6. 백엔드 개발 명세

### 6.1 데이터 모델 (Database Schema)

#### 6.1.1 Camps 테이블

**테이블명**: `camps`

**컬럼 구성**:

| 컬럼명 | 데이터 타입 | 제약조건 | 설명 |
|--------|------------|---------|------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | 캠프 고유 ID |
| name | VARCHAR(255) | NOT NULL | 캠프 이름 |
| location | VARCHAR(255) | NOT NULL | 캠프 지역 (예: 베트남 호치민) |
| target | VARCHAR(255) | NOT NULL | 대상 연령/학년 (예: 유치부, 초등부) |
| period | VARCHAR(255) | NOT NULL | 캠프 기간 (예: 26/01/04 ~ 26/02/07) |
| accommodation | TEXT | NULL | 숙박 시설 정보 |
| price | VARCHAR(100) | NOT NULL | 캠프 가격 |
| consultant | VARCHAR(100) | NOT NULL | 담당 컨설턴트 이름 |
| link | TEXT | NULL | 상세 정보 링크 (네이버 블로그 등) |
| image_url | TEXT | NULL | 캠프 이미지 경로 |
| status | VARCHAR(50) | DEFAULT 'active' | 캠프 상태 (active, inactive) |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 생성 일시 |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정 일시 |

**예시 데이터**:
```sql
INSERT INTO camps (name, location, target, period, accommodation, price, consultant, link, image_url) VALUES
('TAS 국제학교', '베트남 호치민', '유치부, 초등부, 중고등부', '26/01/04 ~ 26/02/07 (5주)', '레지던스 호텔 (5성)', '$3,600 (2주 - 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202', '/images/camps/hochiminh.png'),
('이프렌즈 어학원', '필리핀 세브', '주니어', '26/01/04 ~ 26/01/31 (4주)', '알리시아 바닐라드 호텔 캠퍼스', '468만원 (4주 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202/223954228268', '/images/camps/efriends.png'),
('나트랑 영어캠프', '베트남 나트랑', '유치부, 초등부, 중등부', '25/09/28 ~ 25/10/11 (2주)', '멜리아 빈펄 엠파이어 호텔 (5성)', '$2,700 (2주기준 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202/223900892213', '/images/camps/nhatrang.png');
```

### 6.2 API 설계

#### 6.2.1 기본 엔드포인트 구조
- **Base URL**: `http://localhost:3000/api`
- **Content-Type**: `application/json`
- **응답 형식**: JSON

#### 6.2.2 캠프 관련 API

##### 1) 캠프 목록 조회
**GET** `/api/camps`

**설명**: 활성화된 모든 캠프 목록을 조회합니다.

**요청 파라미터**: 
- Query Parameters (Optional):
  - `status`: 캠프 상태 필터 (기본값: 'active')
  - `location`: 지역별 필터
  - `consultant`: 컨설턴트별 필터

**응답 예시**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "TAS 국제학교",
      "location": "베트남 호치민",
      "target": "유치부, 초등부, 중고등부",
      "period": "26/01/04 ~ 26/02/07 (5주)",
      "accommodation": "레지던스 호텔 (5성)",
      "price": "$3,600 (2주 - 보호자1 + 자녀1)",
      "consultant": "고원장",
      "link": "https://blog.naver.com/another202",
      "imageUrl": "/images/camps/hochiminh.png",
      "status": "active",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "count": 3
}
```

**오류 응답**:
```json
{
  "success": false,
  "error": "서버 오류가 발생했습니다."
}
```

##### 2) 특정 캠프 조회
**GET** `/api/camps/:id`

**설명**: 특정 캠프의 상세 정보를 조회합니다.

**응답 예시**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "TAS 국제학교",
    "location": "베트남 호치민",
    ...
  }
}
```

##### 3) 캠프 생성
**POST** `/api/camps`

**설명**: 새로운 캠프를 등록합니다. (관리자 전용)

**요청 본문**:
```json
{
  "name": "푸꾸옥 공참캠프",
  "location": "베트남 푸꾸옥",
  "target": "초등부, 중등부",
  "period": "26/03/01 ~ 26/03/14 (2주)",
  "accommodation": "5성급 리조트",
  "price": "$3,000",
  "consultant": "고원장",
  "link": "https://blog.naver.com/example",
  "imageUrl": "/images/camps/pukuok.png"
}
```

**응답 예시**:
```json
{
  "success": true,
  "data": {
    "id": 4,
    "name": "푸꾸옥 공참캠프",
    ...
  },
  "message": "캠프가 성공적으로 등록되었습니다."
}
```

##### 4) 캠프 수정
**PUT** `/api/camps/:id`

**설명**: 기존 캠프 정보를 수정합니다. (관리자 전용)

**요청 본문**:
```json
{
  "name": "TAS 국제학교 (업데이트)",
  "price": "$3,800",
  ...
}
```

**응답 예시**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "TAS 국제학교 (업데이트)",
    ...
  },
  "message": "캠프 정보가 성공적으로 수정되었습니다."
}
```

##### 5) 캠프 삭제
**DELETE** `/api/camps/:id`

**설명**: 캠프를 삭제합니다. (관리자 전용)

**응답 예시**:
```json
{
  "success": true,
  "message": "캠프가 성공적으로 삭제되었습니다."
}
```

### 6.3 사용자 흐름 (User Flow)

#### 6.3.1 캠프 안내 페이지 조회 흐름

```
[사용자] → [브라우저] → [프론트엔드] → [백엔드 API] → [데이터베이스]
                                ↓                ↓
                          GET /api/camps    SELECT * FROM camps
                                ↓                ↓
                          ← JSON 응답 ←   캠프 데이터
                                ↓
                          화면에 표시
```

**상세 흐름**:
1. 사용자가 캠프 안내 페이지 접속
2. 프론트엔드(Vue.js)가 마운트되면서 `mounted()` 훅 실행
3. `GET /api/camps` API 호출
4. 백엔드(Node.js + Express)가 요청 수신
5. PostgreSQL 데이터베이스에서 활성 캠프 조회
6. JSON 형식으로 캠프 데이터 반환
7. 프론트엔드에서 데이터 수신 후 상태 업데이트
8. 캠프 카드 형태로 화면에 렌더링

#### 6.3.2 캠프 등록/수정/삭제 흐름

**등록 흐름**:
```
[관리자] → [관리자 페이지] → [폼 작성] → [등록 버튼]
                                              ↓
                                    POST /api/camps
                                              ↓
                                    [데이터베이스에 저장]
                                              ↓
                                    [성공 응답]
                                              ↓
                                    [캠프 안내 페이지로 이동]
```

**수정 흐름**:
```
[관리자] → [캠프 선택] → [정보 수정] → [저장 버튼]
                                          ↓
                                  PUT /api/camps/:id
                                          ↓
                                  [데이터베이스 업데이트]
                                          ↓
                                  [성공 응답]
```

**삭제 흐름**:
```
[관리자] → [삭제 버튼] → [확인 대화상자] → [확인]
                                            ↓
                                  DELETE /api/camps/:id
                                            ↓
                                  [데이터베이스에서 삭제]
                                            ↓
                                  [성공 응답 및 목록 새로고침]
```

### 6.4 백엔드 구현 요구사항

#### 6.4.1 기술 스택
- **런타임**: Node.js (v18 이상)
- **프레임워크**: Express.js
- **데이터베이스**: PostgreSQL
- **ORM/Query Builder**: pg (node-postgres) 또는 Sequelize
- **환경변수 관리**: dotenv
- **CORS**: cors 미들웨어

#### 6.4.2 프로젝트 구조
```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # DB 연결 설정
│   ├── controllers/
│   │   └── campController.js    # 캠프 관련 비즈니스 로직
│   ├── routes/
│   │   └── campRoutes.js        # API 라우트 정의
│   ├── models/
│   │   └── Camp.js              # 캠프 데이터 모델
│   ├── middleware/
│   │   └── errorHandler.js     # 에러 처리 미들웨어
│   └── app.js                   # Express 앱 설정
├── .env                         # 환경 변수
├── .gitignore
├── package.json
└── server.js                    # 서버 시작점
```

#### 6.4.3 환경 변수 (.env)
```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=another_edu
DB_USER=postgres
DB_PASSWORD=your_password
NODE_ENV=development
```

#### 6.4.4 데이터베이스 초기화 스크립트
```sql
-- 데이터베이스 생성
CREATE DATABASE another_edu;

-- camps 테이블 생성
CREATE TABLE camps (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  target VARCHAR(255) NOT NULL,
  period VARCHAR(255) NOT NULL,
  accommodation TEXT,
  price VARCHAR(100) NOT NULL,
  consultant VARCHAR(100) NOT NULL,
  link TEXT,
  image_url TEXT,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 초기 데이터 삽입
INSERT INTO camps (name, location, target, period, accommodation, price, consultant, link, image_url) VALUES
('TAS 국제학교', '베트남 호치민', '유치부, 초등부, 중고등부', '26/01/04 ~ 26/02/07 (5주)', '레지던스 호텔 (5성)', '$3,600 (2주 - 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202', '/images/camps/hochiminh.png'),
('이프렌즈 어학원', '필리핀 세브', '주니어', '26/01/04 ~ 26/01/31 (4주)', '알리시아 바닐라드 호텔 캠퍼스', '468만원 (4주 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202/223954228268', '/images/camps/efriends.png'),
('나트랑 영어캠프', '베트남 나트랑', '유치부, 초등부, 중등부', '25/09/28 ~ 25/10/11 (2주)', '멜리아 빈펄 엠파이어 호텔 (5성)', '$2,700 (2주기준 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202/223900892213', '/images/camps/nhatrang.png');
```

### 6.5 보안 고려사항
- **입력 검증**: 모든 사용자 입력에 대한 유효성 검사
- **SQL Injection 방지**: Parameterized Query 사용
- **XSS 방지**: 입력 데이터 이스케이프 처리
- **CORS 설정**: 프론트엔드 도메인만 허용
- **관리자 인증**: 향후 JWT 토큰 기반 인증 구현 권장

### 6.6 에러 처리
- **400 Bad Request**: 잘못된 요청 형식
- **404 Not Found**: 리소스를 찾을 수 없음
- **500 Internal Server Error**: 서버 내부 오류
- 모든 에러는 일관된 형식으로 반환:
```json
{
  "success": false,
  "error": "에러 메시지",
  "statusCode": 400
}
```

### 6.7 개발 우선순위
1. **Phase 1**: 캠프 조회 API (GET /api/camps)
2. **Phase 2**: 캠프 CRUD API 완성 (POST, PUT, DELETE)
3. **Phase 3**: 프론트엔드와 통합 (localStorage → API 연동)
4. **Phase 4**: 에러 처리 및 유효성 검사 강화
5. **Phase 5**: 관리자 인증 기능 추가