import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 디자인 가이드 시맨틱 토큰
        primary: {
          DEFAULT: "#7C3AED", // Purple 600 — CTA, 강조
          dark: "#6D28D9",    // Hover/Pressed
          light: "#EDE9FE",   // 선택 카드/칩 배경
          400: "#A78BFA",     // 미세 보조 (헤더 그라데이션 등)
        },
        surface: "#FAFAFA",   // 약한 면 분리
        ink: "#18181B",       // Text Primary
        muted: "#71717A",     // Text Secondary
        subtle: "#A1A1AA",    // Text Tertiary
        line: "#E4E4E7",      // Border
        warning: {
          DEFAULT: "#FACC15", // Accent Yellow — 주의 아이콘 한정
          soft: "#FEF9C3",    // 주의 카드 배경
          ink: "#854D0E",     // 주의 텍스트
        },
      },
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "Helvetica Neue",
          "Segoe UI",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      fontSize: {
        // 가이드 타이포 시스템
        caption: ["12px", { lineHeight: "1.5", letterSpacing: "-0.005em" }],
        chip: ["14px", { lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "500" }],
        body: ["16px", { lineHeight: "1.55", letterSpacing: "-0.01em", fontWeight: "500" }],
        button: ["16px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }],
        subtitle: ["14px", { lineHeight: "1.55", letterSpacing: "-0.005em" }],
        title: ["24px", { lineHeight: "1.35", letterSpacing: "-0.025em", fontWeight: "700" }],
      },
      borderRadius: {
        // 가이드: Card 16, Button/Input 12, Chip 999
        card: "16px",
        btn: "12px",
        chip: "9999px",
      },
      boxShadow: {
        // 가이드는 그림자 최소화. CTA 상단 분리감만 유지.
        cta: "0 -4px 12px rgba(24, 24, 27, 0.04)",
        soft: "0 1px 3px rgba(24, 24, 27, 0.04)",
        card: "0 4px 16px rgba(24, 24, 27, 0.06)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        "scan-line": "scanLine 1.8s ease-in-out infinite",
        "pulse-slow": "pulse 2.4s ease-in-out infinite",
        "draw-line": "drawLine 1.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
