export type TempReading = {
  time: string;
  temp: number;
  location: string;
};

export type SafetyDetail = {
  name: string;
  result: "불검출" | "검출";
  LOD: string;
};

export type Recipe = {
  title: string;
  category: string;
  time: string;
};

export const mockProduct = {
  id: "SD-BD-2026-0420-A14",
  lotNumber: "BD-2026-0420-A14",
  productName: "슭돈 맘스 안심살 슬라이스",
  weight: "150g × 4팩",

  farm: {
    name: "이시돌 영농조합법인",
    location: "강원도 횡성군",
    coordinates: { lat: 37.491, lng: 127.985 },
    certificationYear: 2013,
    certificationBody: "국립농산물품질관리원",
    breedingCount: 5800,
    feed: "백두대간 무항생제 프리미엄 사료",
    breedingPeriod: 6, // months
    shipmentWeight: 110, // kg
    vaccineHistory: ["콜레라", "구제역"],
    externalAccessRestricted: true,
    recentViolations: 0,
  },

  processing: {
    slaughterhouse: "강원LPC",
    slaughterhouseHACCP: true,
    slaughterDateTime: "2026-04-20T09:14:00+09:00",
    agingHours: 48,
    sortingDateTime: "2026-04-22T10:00:00+09:00",
    sortingLine: "무항생제 전용 라인",
    packagingDateTime: "2026-04-22T11:30:00+09:00",
    packagingType: "MAP (Modified Atmosphere Packaging)",
    gasComposition: { nitrogen: 80, oxygen: 20 },
    shipmentReadyDateTime: "2026-04-22T13:00:00+09:00",
  },

  safetyTest: {
    agency: "KOTITI 시험연구원",
    testDate: "2026-04-19",
    method: "LC-MS/MS 정량 다성분 분석",
    categories: {
      antibiotics: 74,
      hormones: 3,
      otherDrugs: 6,
    },
    totalItems: 83,
    overallResult: "전 항목 불검출",
    detailResults: [
      { name: "테트라사이클린계", result: "불검출", LOD: "0.002 mg/kg 이하" },
      { name: "페니실린계", result: "불검출", LOD: "0.005 mg/kg 이하" },
      { name: "설폰아마이드계", result: "불검출", LOD: "0.010 mg/kg 이하" },
      { name: "성장호르몬", result: "불검출", LOD: "-" },
      { name: "스트렙토마이신", result: "불검출", LOD: "0.050 mg/kg 이하" },
      { name: "엔로플록사신", result: "불검출", LOD: "0.030 mg/kg 이하" },
    ] as SafetyDetail[],
    complianceRate: "식약처 잔류허용기준 대비 100% 미만",
  },

  coldChain: {
    totalHours: 21.5,
    averageTemp: 4.2,
    tempReadings: [
      { time: "2026-04-22T14:00:00+09:00", temp: 3.8, location: "출고 (원주)" },
      { time: "2026-04-22T17:00:00+09:00", temp: 3.9, location: "운송 중" },
      {
        time: "2026-04-22T20:00:00+09:00",
        temp: 4.1,
        location: "물류 허브 (이천)",
      },
      { time: "2026-04-22T23:00:00+09:00", temp: 4.0, location: "운송 중" },
      { time: "2026-04-23T02:00:00+09:00", temp: 4.3, location: "운송 중" },
      {
        time: "2026-04-23T06:00:00+09:00",
        temp: 4.5,
        location: "배송 허브 (서대문)",
      },
      { time: "2026-04-23T09:00:00+09:00", temp: 4.4, location: "배송 중" },
      { time: "2026-04-23T11:30:00+09:00", temp: 4.2, location: "고객 수령" },
    ] as TempReading[],
    standardMaxTemp: 5.0,
  },

  nutrition: {
    recommendedDailyIntake: "100~120g",
    ironPer100g: 1.2, // mg
    proteinPer100g: 22, // g
    fatPer100g: 4.5, // g
  },

  expertComment: {
    text: "무항생제 원료에 잔류 검사 수치까지 공개된 제품은 임신 중 안심하고 섭취 가능합니다",
    doctorName: "김지영",
    clinic: "신촌여성의원",
    position: "원장",
  },

  recipes: [
    { title: "산모 회복 돈육 미역국", category: "산후식", time: "30분" },
    { title: "저염 돈육 미트볼 이유식", category: "유아식 12개월+", time: "25분" },
    { title: "임산부 철분 보충 안심 스테이크", category: "임산부식", time: "15분" },
  ] as Recipe[],
};

export type MockProduct = typeof mockProduct;
