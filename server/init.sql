-- 어나더에듀 데이터베이스 초기화 스크립트

-- 데이터베이스 생성 (필요시)
-- CREATE DATABASE another_edu;

-- 데이터베이스 연결
-- \c another_edu

-- 기존 테이블 삭제 (재초기화 시)
DROP TABLE IF EXISTS camps CASCADE;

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

-- 인덱스 생성 (성능 최적화)
CREATE INDEX idx_camps_status ON camps(status);
CREATE INDEX idx_camps_location ON camps(location);
CREATE INDEX idx_camps_consultant ON camps(consultant);
CREATE INDEX idx_camps_created_at ON camps(created_at DESC);

-- 초기 데이터 삽입
INSERT INTO camps (name, location, target, period, accommodation, price, consultant, link, image_url) VALUES
('TAS 국제학교', '베트남 호치민', '유치부, 초등부, 중고등부', '26/01/04 ~ 26/02/07 (5주)', '레지던스 호텔 (5성)', '$3,600 (2주 - 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202', '/images/camps/hochiminh.png'),
('이프렌즈 어학원', '필리핀 세브', '주니어', '26/01/04 ~ 26/01/31 (4주)', '알리시아 바닐라드 호텔 캠퍼스', '468만원 (4주 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202/223954228268', '/images/camps/efriends.png'),
('나트랑 영어캠프', '베트남 나트랑', '유치부, 초등부, 중등부', '25/09/28 ~ 25/10/11 (2주)', '멜리아 빈펄 엠파이어 호텔 (5성)', '$2,700 (2주기준 보호자1 + 자녀1)', '고원장', 'https://blog.naver.com/another202/223900892213', '/images/camps/nhatrang.png');

-- 데이터 확인
SELECT * FROM camps;
