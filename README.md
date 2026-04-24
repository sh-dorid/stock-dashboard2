# 📈 StockView: 프리미엄 통합 주식 대시보드

**StockView**는 실시간 주식 시세, 인터랙티브 차트 분석, 그리고 관련 최신 경제 뉴스를 한눈에 파악할 수 있는 고성능 주식 현황판 서비스입니다. 
전문적인 금융 거래소 감성의 **Elegant Dark 테마**와 강력한 데이터 연동을 통해 직관적이고 몰입감 있는 투자 환경을 제공합니다.

---

## ✨ 주요 기능

### 1. 실시간 주가 차트 및 시세
- **Yahoo Finance 연동**: 자체 프록시 서버(Express) 설정을 통해 CORS 우회 및 API 제한 없이 Yahoo Finance의 실시간 시장 데이터(가격, 등락률 등)를 빠르고 안정적으로 가져옵니다.
- **인터랙티브 분석 차트**: `Recharts`를 기반으로 기간별(1일, 1주, 1개월, 3개월, 1년) 주가 추이와 영역 차트를 부드러운 애니메이션과 툴팁을 통해 시각적으로 제공합니다.

### 2. 스마트 종목 검색 및 워치리스트
- **실시간 종목 검색 (Search)**: 헤더의 검색창을 활용해 주식 심볼(예: `AAPL`)이나 기업명으로 증권 및 ETF를 빠르게 검색하고 대시보드 화면에 즉시 로드할 수 있습니다.
- **관심 종목 모니터링**: 좌측 워치리스트(Watchlist) 패널을 통해 내가 선택한 종목들의 시세 변화를 지속적으로 트래킹할 수 있습니다.

### 3. 실시간 경제 뉴스 피드
- **NewsAPI 기반 트렌드 수집**: 검색된 종목/키워드를 바탕으로 최신 글로벌 주요 경제 뉴스와 인사이트를 실시간으로 우측 피드에서 확인할 수 있습니다.
- **정보 대시보드**: 뉴스 외에도 주요 지표(Key Stats)와 가상의 일일 센티먼트(Daily Sentiment) 인디케이터가 포함되어 있어 투자 결정에 참고를 할 수 있도록 구성되었습니다.

### 4. 전문 거래소 스타일 UI (Elegant Dark)
- 가독성이 뛰어난 네온 엑센트(그린/레드) 기반의 다크 테마를 적용했습니다.
- Tailwind CSS를 적극 활용해 설계된 디자인 시스템으로 글래스모피즘(Glassmorphism)과 반응형 레이아웃을 통해 최적의 웹/앱 경험을 선사합니다.

---

## 🛠 기술 스택

- **Frontend**: React 19 (TypeScript), Vite 6
- **Styling**: Tailwind CSS (v4)
- **Charts & Icons**: Recharts, Lucide React
- **Backend / Proxy**: Node.js, Express, tsx (Vite Middleware 통합 서버)
- **Data APIs**: Yahoo Finance API (자체 프록시를 통해 연동), NewsAPI

---

## 🚀 시작하기

### 1. 환경 변수 설정
원활한 뉴스 데이터 수신을 위해 프로젝트 루트 폴더에 `.env` 파일을 만들고 아래 API 키를 설정하세요. (*주식 정보는 Yahoo 프록시를 사용하므로 별도의 키가 필요하지 않습니다.*)

```env
# 뉴스 데이터를 받아오기 위한 NewsAPI 키 (https://newsapi.org/ 에서 발급)
VITE_NEWS_API_KEY=발급받은_API_KEY
```

### 2. 설치 및 실행 명령어

```bash
# 프로젝트 의존성 모듈 설치
npm install

# 개발 서버 실행 (프론트엔드 리액트 앱 + API 프록시 서버 동시 실행)
npm run dev
```

서버가 실행되면, `http://localhost:3000` 주소를 브라우저에 입력하여 대시보드에 접속할 수 있습니다.

### 3. 프로덕션 빌드

```bash
# 배포용 정적 자산 빌드
npm run build

# 빌드된 프로덕션 서버 실행
npm run start
```

---

## 📂 주요 폴더 구조
```text
/
├── server.ts               # Yahoo Finance Proxy API 및 Vite Express 커스텀 서버
├── src/
│   ├── components/         # UI 컴포넌트 
│   │   ├── Header.tsx      # 헤더 및 실시간 종목 검색 자동완성 
│   │   ├── PriceChart.tsx  # Recharts 기반 주가 차트 
│   │   ├── Watchlist.tsx   # 관심 종목 리스트 패널
│   │   └── NewsFeed.tsx    # 종목 관련 실시간 뉴스 피드
│   ├── services/           # 데이터 페칭 로직 (api.ts)
│   ├── lib/                # 유틸리티 (utils.ts - 통화 포맷 변환 및 CSS 클래스 병합)
│   ├── App.tsx             # 메인 앱 대시보드 레이아웃 조립
│   └── index.css           # 글로벌 테마, 폰트 및 Tailwind CSS CSS 변수 설정
├── package.json            
└── vite.config.ts          
```
