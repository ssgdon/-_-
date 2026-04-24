# 슭돈 맘스 & 베이비 — 원료 투명성 프로토타입

> **"인증 마크가 아니라, 실측 데이터로 증명합니다."**
>
> 한국 F&B 스타트업 **슭돈(Slugddon)**의 임산부·유아식 프리미엄 돈육
> 브랜드 "슭돈 맘스 & 베이비"의 QR 이력조회 프로토타입입니다.
> 소상공인 액셀러레이터(콜즈다이나믹스) 대표에게 데모용으로 시연하기 위해
> 제작되었습니다.

---

## 프로젝트 목적

소비자가 제품 포장지의 **QR 코드**를 스캔하면, 해당 로트(Lot)의 돼지고기가
어떤 농장에서 길러져 어떻게 가공되고, 어떤 검사를 거쳐, 어떤 온도로 배송되었는지
**5단계 실측 데이터**를 한 화면에서 확인할 수 있습니다.

**핵심 차별점**은 공인 시험·검사 기관(KOTITI)의 **잔류 검사 수치를 원문 그대로
공개**하는 것입니다. 인증 배지 하나로 뭉뚱그리지 않고, 검출한계(LOD)까지
숫자로 보여줌으로써 임산부·유아 보호자의 **불신을 "확인"으로 전환**합니다.

---

## 실행 방법

### 로컬 개발

```bash
npm install
npm run dev
# http://localhost:3000 열기
```

### 정적 export (GitHub Pages 와 동일한 산출물)

```bash
npm run build
# 결과물: ./out  (그대로 정적 호스팅 가능)
npx serve out  # 로컬 미리보기 (선택)
```

- 모바일 우선 설계 (375px 기준 최적화). 데스크톱 브라우저에서도 중앙 모바일
  뷰포트로 렌더됩니다.
- 별도 앱 설치 불필요. 브라우저에서 바로 열립니다.

### 🌐 GitHub Pages 배포

이 저장소는 `.github/workflows/deploy.yml` 워크플로로 **자동 배포**됩니다.

**최초 1회 GitHub 저장소 설정**:

1. 저장소 페이지 → **Settings** → **Pages**
2. *Source* 항목을 **GitHub Actions** 로 변경
3. (선택) *Custom domain* 미설정 시 기본 URL:
   `https://ssgdon.github.io/-_-/`
4. 워크플로 트리거: `main` 또는 `claude/**` 브랜치에 push 시 자동 실행
5. **Actions** 탭에서 진행 상황 확인 → 완료되면 위 URL 에서 확인 가능

**경로 안내**:
- 진입: `https://ssgdon.github.io/-_-/`
- 상세: `https://ssgdon.github.io/-_-/product/SD-BD-2026-0420-A14/`

> `next.config.mjs` 의 `basePath: "/-_-"` 가 저장소 이름과 일치해야 합니다.
> 다른 이름의 저장소로 fork 시 이 값을 함께 수정하세요.

---

## 기술 스택

| 레이어 | 선택 |
| --- | --- |
| 프레임워크 | Next.js 14 (App Router) + TypeScript |
| 스타일 | Tailwind CSS (커스텀 브랜드 팔레트) |
| 아이콘 | lucide-react |
| 차트 | recharts (콜드체인 온도 그래프) |
| 애니메이션 | Tailwind keyframes + IntersectionObserver 기반 reveal |
| 폰트 | Pretendard Variable (CDN), Inter |

---

## 화면 구성

### 1. QR 스캔 진입 페이지 (`/`)
- 브랜드 로고 + 태그라인
- QR 스캔 시뮬레이션 버튼 (클릭 시 0.9초 스캔 라인 애니메이션 → 상세 페이지 이동)
- 하단에 사육·검사·콜드체인 3가지 핵심 수치 프리뷰

### 2. 제품 상세 (`/product/SD-BD-2026-0420-A14`)
단일 페이지 스크롤 구조. 각 섹션은 스크롤 진입 시 fade-in-up 애니메이션으로
순차 노출됩니다.

| 섹션 | 내용 |
| --- | --- |
| **ProductHeader** | 제품명 · 로트번호 · 3개 신뢰 배지 (농장/항생제/콜드체인) |
| **FarmSection** | 이시돌 영농조합법인 · 강원 횡성 · 13년 연속 무항생제 인증 · 사육 두수/기간/사료/체중 · 위반 이력 |
| **ProcessingTimeline** | 도축 → 48시간 숙성 → 분류 → MAP 포장 → 출고 (시간 단위 타임라인) |
| **SafetyTestSection** ⭐ | **KOTITI 시험연구원 실측 데이터** · 83종 정량 분석 · LC-MS/MS · 항목별 검출한계 공개 · "전 항목 불검출" |
| **ColdChainChart** | 21시간 30분 · 평균 4.2°C · 5°C 기준선 · 8개 포인트 실데이터 라인 그래프 |
| **NutritionGuide** | 임산부 일일 권장 섭취량 · 철분/단백질/지방 함량 |
| **ExpertComment** | 자문의 (김지영 원장, 신촌여성의원) 코멘트 카드 |
| **RecipePreview** | 산후식 · 유아식 12개월+ · 임산부식 레시피 가로 스크롤 |
| **BottomCTA** | 구독 신청 + 매장 방문 예약 (sticky) |

---

## 디자인 원칙

1. **차분한 신뢰감** — 의료·제약 브랜드 톤. 과장 카피 배제.
2. **정보 위계 명확** — 1화면 1섹션, 섹션마다 타이틀·Step 번호·한 줄 설명.
3. **핵심 데이터 = 숫자** — 평균 온도, 검사 항목 수, 사육 기간 등은 tabular-nums.
4. **컬러 최소화**
   - `#2D5A3D` 브랜드 그린 (신뢰·자연)
   - `#FAF7F2` 크림 (배경, 여백)
   - `#E87A47` 오렌지 (임산부·아기 감성, 포인트만)

---

## 디렉토리 구조

```
slugddon-moms-app/
├── app/
│   ├── page.tsx                  # 화면 1 (QR 진입)
│   ├── product/[lot]/page.tsx    # 화면 2~7 (상세 통합)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ProductHeader.tsx
│   ├── FarmSection.tsx
│   ├── ProcessingTimeline.tsx
│   ├── SafetyTestSection.tsx     # 핵심 차별점 섹션
│   ├── ColdChainChart.tsx
│   ├── NutritionGuide.tsx
│   ├── ExpertComment.tsx
│   ├── RecipePreview.tsx
│   ├── BottomCTA.tsx
│   ├── RevealOnScroll.tsx        # 스크롤 fade-in wrapper
│   ├── ScrollTopFab.tsx
│   └── SectionTitle.tsx
├── data/
│   └── mock-product.ts           # 단일 소스 mock 데이터
├── lib/
│   └── format.ts                 # 한국어 날짜 포맷 유틸
└── README.md
```

---

## 실 서비스로 발전 시 TODO

### 데이터·백엔드
- [ ] 백두대간 영농조합 ERP 연동 → 농장 단위 실데이터 feed
- [ ] KOTITI / 축산물품질평가원 API 또는 리포트 PDF OCR 파이프라인
- [ ] 로트별 QR 발행 시스템 (패키징 라인 프린터 연동)
- [ ] 콜드체인 IoT (차량 LTE 온도 로거) 실시간 수집 → 5분 단위 포인트 저장
- [ ] HACCP 도축장(강원LPC) 작업 일보 연동

### 프론트엔드
- [ ] 실제 QR 스캔 (WebRTC `BarcodeDetector` + ZXing fallback)
- [ ] 로트별 동적 OG 이미지 생성 (공유용)
- [ ] 임산부/유아 보호자/일반 소비자 **프로필 맞춤 섹션 순서**
- [ ] 공식 PDF 리포트 뷰어 (서명 검증 배지 포함)
- [ ] 다국어 (영어 · 중국어 · 일본어) — 수출·해외 거주자 대응

### 신뢰 & 규제
- [ ] 식약처 표시 기준 자동 검증 레이어
- [ ] 블록체인/해시 기반 데이터 무결성 증명 (옵션)
- [ ] 개인정보 분리 (소비자 수령 위치는 해시/가명 처리)

### 커머스
- [ ] 구독 결제 (주 1회 / 격주 / 월 1회 플랜)
- [ ] 이화여대 슭돈 본점 매장 방문 예약 (타임슬롯)
- [ ] 재구매 플로우 (QR → "이 로트 다시 주문")

### 운영
- [ ] 어드민: 로트별 배포 상태 모니터링, 리포트 업로드
- [ ] CS 대응용 로트 역추적 (리콜 시나리오)

---

## 시연 팁 (투자자 데모)

1. **모바일 뷰로 시연**: 브라우저 개발자 도구 (Cmd/Ctrl+Shift+M) → iPhone 12 Pro
2. QR 스캔 버튼 클릭 → 스캔 라인 애니메이션 연출 **0.9초** 강조
3. 스크롤하며 "Step 3 · 안전성 검증" 섹션에서 멈추고 **실측 수치** 강조
4. "공식 리포트 PDF 다운로드" 클릭 → 토스트 안내 → "실 서비스에서는 공인
   리포트 서명 검증까지 제공" 설명

---

© 2026 Slugddon. Prototype demo build only.
