"use client";

import Link from "next/link";
import { ChevronLeft, MapPin, ShieldCheck, Thermometer } from "lucide-react";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  product: MockProduct;
};

export default function ProductHeader({ product }: Props) {
  return (
    <header className="animate-fade-in">
      <nav className="flex items-center justify-between px-5 pt-4">
        <Link
          href="/"
          aria-label="뒤로 가기"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white transition active:scale-95"
        >
          <ChevronLeft className="h-5 w-5 text-ink" strokeWidth={2.25} />
        </Link>
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[11px] font-medium text-subtle">로트 번호</span>
          <span className="tabular text-[12px] font-semibold text-ink">
            {product.lotNumber}
          </span>
        </div>
      </nav>

      <div className="relative mx-5 mt-4 overflow-hidden rounded-3xl bg-primary p-6 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary-dark/40 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-primary-400/30 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-chip bg-white/15 px-2.5 py-1 text-[12px] font-semibold tracking-tight text-white backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.25} />
            맘스 전용 라인
          </span>
          <h1 className="mt-3 text-[24px] font-bold leading-[1.25] tracking-tight text-balance">
            {product.productName}
          </h1>
          <p className="mt-1.5 text-[14px] font-medium text-white/85">
            {product.weight} · 냉장 4°C 이하 보관해요
          </p>

          <div className="mt-5 flex items-center justify-center">
            <PorkPackageIllustration />
          </div>
        </div>
      </div>

      <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
        <TrustBadge
          icon={<MapPin className="h-4 w-4" strokeWidth={2.25} />}
          title="강원 횡성"
          subtitle="이시돌농장"
        />
        <TrustBadge
          icon={<ShieldCheck className="h-4 w-4" strokeWidth={2.25} />}
          title="0건"
          subtitle="항생제 검출"
          highlight
        />
        <TrustBadge
          icon={<Thermometer className="h-4 w-4" strokeWidth={2.25} />}
          title="4.2°C"
          subtitle="콜드체인 유지"
        />
      </div>

      <div className="mx-5 mt-4 flex items-center justify-center gap-1.5 rounded-chip bg-primary-light/60 px-4 py-2.5 text-[12.5px] font-medium text-primary-dark">
        <span>한 팩의 여정을 함께 따라가볼까요?</span>
        <span className="animate-pulse-slow">↓</span>
      </div>
    </header>
  );
}

function TrustBadge({
  icon,
  title,
  subtitle,
  highlight = false,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-card border p-3.5 transition ${
        highlight ? "border-primary/30 bg-primary-light" : "border-line bg-white"
      }`}
    >
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
          highlight ? "bg-primary text-white" : "bg-surface text-primary"
        }`}
      >
        {icon}
      </div>
      <div className="mt-2 text-[14px] font-bold leading-tight text-ink">
        {title}
      </div>
      <div className="mt-0.5 text-[12px] leading-tight text-muted">
        {subtitle}
      </div>
    </div>
  );
}

function PorkPackageIllustration() {
  return (
    <svg
      viewBox="0 0 240 140"
      className="h-[130px] w-full max-w-[280px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pkgBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="meatGrad" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FCA5A5" />
          <stop offset="0.5" stopColor="#F87171" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
        <linearGradient id="meatHighlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="shine" cx="0.3" cy="0.2" r="0.6">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dx="0" dy="2" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.25" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* tray shadow */}
      <ellipse cx="120" cy="128" rx="92" ry="6" fill="rgba(0,0,0,0.18)" />

      {/* tray base */}
      <rect
        x="28"
        y="24"
        width="184"
        height="100"
        rx="16"
        fill="url(#pkgBg)"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1"
      />

      {/* meat content */}
      <rect
        x="44"
        y="42"
        width="152"
        height="68"
        rx="10"
        fill="url(#meatGrad)"
      />
      <rect
        x="44"
        y="42"
        width="152"
        height="68"
        rx="10"
        fill="url(#meatHighlight)"
      />
      <rect
        x="44"
        y="42"
        width="152"
        height="68"
        rx="10"
        fill="url(#shine)"
      />

      {/* marbling lines */}
      <path
        d="M58 64 Q 86 50 116 64 T 184 60"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M62 80 Q 96 72 130 78 T 188 76"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M50 96 Q 80 88 116 92 T 188 90"
        stroke="rgba(255,255,255,0.32)"
        strokeWidth="1.25"
        fill="none"
        strokeLinecap="round"
      />

      {/* fat marbling specks */}
      <ellipse cx="92" cy="70" rx="3" ry="1.5" fill="rgba(255,255,255,0.45)" />
      <ellipse cx="148" cy="84" rx="2.5" ry="1" fill="rgba(255,255,255,0.4)" />
      <ellipse cx="76" cy="90" rx="2" ry="1" fill="rgba(255,255,255,0.35)" />

      {/* product label */}
      <rect
        x="44"
        y="28"
        width="80"
        height="14"
        rx="4"
        fill="#6D28D9"
      />
      <text
        x="84"
        y="38"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        fill="#FFFFFF"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.8"
      >
        MOMS &amp; BABY
      </text>

      {/* certified mark */}
      <circle cx="184" cy="34" r="9" fill="#FFFFFF" />
      <circle cx="184" cy="34" r="9" stroke="#7C3AED" strokeWidth="1" />
      <text
        x="184"
        y="37"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        fill="#7C3AED"
        fontFamily="Inter, sans-serif"
      >
        ✓
      </text>
    </svg>
  );
}
