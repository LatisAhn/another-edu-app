# 어나더에듀 백엔드 서버

Node.js + Express + PostgreSQL 기반의 RESTful API 서버

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 참고하여 `.env` 파일을 생성하고 다음 정보를 입력하세요:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=another_edu
DB_USER=postgres
DB_PASSWORD=your_password
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. 데이터베이스 설정

PostgreSQL이 설치되어 있어야 합니다.

#### 데이터베이스 생성 및 테이블 초기화:

```sql
-- 데이터베이스 생성
CREATE DATABASE another_edu;

-- 데이터베이스 연결 후
\c another_edu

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

### 4. 서버 실행

#### 개발 모드 (nodemon 사용):
```bash
npm run dev
```

#### 프로덕션 모드:
```bash
npm start
```

서버가 시작되면 `http://localhost:3000`에서 접속 가능합니다.

## 📡 API 엔드포인트

### Base URL
```
http://localhost:3000/api
```

### 캠프 관련 API

#### 1. 모든 캠프 조회
```
GET /api/camps
```

**Query Parameters** (옵션):
- `status`: 캠프 상태 필터 (예: active, inactive)
- `location`: 지역 필터 (예: 베트남)
- `consultant`: 컨설턴트 필터 (예: 고원장)

**응답 예시**:
```json
{
  "success": true,
  "data": [...],
  "count": 3
}
```

#### 2. 특정 캠프 조회
```
GET /api/camps/:id
```

#### 3. 캠프 생성
```
POST /api/camps
Content-Type: application/json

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

#### 4. 캠프 수정
```
PUT /api/camps/:id
Content-Type: application/json

{
  "name": "TAS 국제학교 (업데이트)",
  "price": "$3,800"
}
```

#### 5. 캠프 삭제
```
DELETE /api/camps/:id
```

## 🏗️ 프로젝트 구조

```
server/
├── src/
│   ├── config/
│   │   └── database.js          # PostgreSQL 연결 설정
│   ├── controllers/
│   │   └── campController.js    # 캠프 비즈니스 로직
│   ├── routes/
│   │   └── campRoutes.js        # API 라우트
│   ├── models/
│   │   └── Camp.js              # 캠프 데이터 모델
│   ├── middleware/
│   │   └── errorHandler.js      # 에러 처리
│   └── app.js                   # Express 앱 설정
├── .env                         # 환경 변수
├── .env.example                 # 환경 변수 예시
├── .gitignore
├── package.json
├── server.js                    # 서버 시작점
└── README.md
```

## 🧪 API 테스트

### curl 사용 예시

```bash
# 캠프 목록 조회
curl http://localhost:3000/api/camps

# 특정 캠프 조회
curl http://localhost:3000/api/camps/1

# 캠프 생성
curl -X POST http://localhost:3000/api/camps \
  -H "Content-Type: application/json" \
  -d '{"name":"테스트 캠프","location":"베트남","target":"초등부","period":"2주","price":"$1000","consultant":"고원장"}'

# 캠프 수정
curl -X PUT http://localhost:3000/api/camps/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"수정된 캠프명","price":"$2000"}'

# 캠프 삭제
curl -X DELETE http://localhost:3000/api/camps/1
```

## 🔧 개발 도구

- **Postman**: API 테스트 도구
- **pgAdmin**: PostgreSQL 관리 도구
- **nodemon**: 자동 재시작 (개발 모드)

## 📝 참고사항

- 모든 API는 JSON 형식으로 응답합니다
- CORS가 설정되어 있어 프론트엔드에서 접근 가능합니다
- 에러 발생 시 일관된 형식으로 응답합니다
- PostgreSQL 데이터베이스가 실행 중이어야 합니다
