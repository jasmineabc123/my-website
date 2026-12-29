# K-Expo Tokyo 2027 기업 디렉터리 시제품

Google Sites의 안내 사이트와 별도로, GitHub Pages에서 다음 기능을 구현한 시제품입니다.

- 기업명, 제품명, HS Code 검색
- 카테고리 및 세부 카테고리 필터
- 기업 상세정보 모달
- 미팅 희망기업 선택
- `localStorage` 기반 My Meeting List 유지
- 선택 목록 확인 및 제출 화면

## GitHub Pages에 올리는 방법

`index.html`, `style.css`, `app.js`, `config.js`, `companies.json`을 같은 저장소의 최상위에 업로드한 뒤 GitHub Pages를 켭니다.

## 실제 운영 전 수정할 파일

### companies.json

샘플 기업 3개를 실제 기업 데이터로 교체합니다. 기업별로 다음 정보를 넣을 수 있습니다.

```json
{
  "id": "unique-id",
  "companyName": "기업명",
  "categories": ["Food"],
  "subCategory": "Beverages",
  "products": [{"name":"제품명","description":"제품설명","hsCode":"HS코드"}],
  "image": "이미지 공개 URL"
}
```

### config.js

실제 Google Form 주소를 `googleFormUrl`에 입력합니다. 기업 선택값까지 Google Form 응답에 자동으로 넣으려면 Google Form의 entry ID와 Apps Script 연동을 추가해야 합니다. 현재 시제품은 선택 목록을 브라우저에 유지하고, 제출 연결 위치를 마련해 둔 상태입니다.
