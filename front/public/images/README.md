# 이미지 폴더 구조

이 폴더는 웹사이트에서 사용되는 이미지 파일들을 저장합니다.

## 폴더 구조

```
public/images/
├── camps/          # 캠프 카드 이미지
│   ├── tas.jpg
│   ├── efriends.jpg
│   └── nhatrang.jpg
│
└── banners/        # 메인 배너 이미지
    ├── banner1.jpg
    ├── banner2.jpg
    └── ...
```

## 사용 방법

### 캠프 이미지 추가
1. 캠프 관련 이미지를 `camps/` 폴더에 저장
2. 파일명은 영문으로 간단하게 작성 (예: `tas.jpg`, `nhatrang.jpg`)
3. 권장 이미지 크기: 800x500px (가로:세로 = 16:10)
4. 권장 포맷: JPG, PNG

### 배너 이미지 추가
1. 메인 배너 이미지를 `banners/` 폴더에 저장
2. 순서대로 `banner1.jpg`, `banner2.jpg` 등으로 저장
3. 권장 이미지 크기: 1920x600px
4. 권장 포맷: JPG, PNG

## 코드에서 사용하기

```javascript
// 캠프 이미지
imageUrl: '/images/camps/tas.jpg'

// 배너 이미지
bannerUrl: '/images/banners/banner1.jpg'
```

## 주의사항
- 이미지 파일 크기는 가능한 한 최적화해서 업로드 (권장: 500KB 이하)
- 파일명에 한글, 공백, 특수문자 사용 금지
- 저작권이 있는 이미지는 사용 권한 확인 필요
