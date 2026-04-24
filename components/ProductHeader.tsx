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
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur transition active:scale-95"
        >
          <ChevronLeft className="h-5 w-5 text-brand-ink" />
        </Link>
        <span className="tabular text-[11px] font-medium text-brand-gray">
          Lot. {product.lotNumber}
        </span>
      </nav>

      <div className="relative mx-5 mt-3 overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-green via-brand-green to-brand-greenDark p-6 text-brand-cream shadow-card">
        <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brand-orange/20 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-brand-cream/10 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/90 px-2.5 py-0.5 text-[11px] font-bold text-white">
            맘스 전용 라인
          </span>
          <h1 className="mt-3 text-[22px] font-bold leading-tight text-balance">
            {product.productName}
          </h1>
          <p className="mt-1 text-[13px] text-brand-cream/80">
            {product.weight} · 냉장 4°C 이하 보관
          </p>

          <div className="mt-5 flex items-center justify-center">
            <PorkPackageIllustration />
          </div>
        </div>
      </div>

      <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
        <TrustBadge
          icon={<MapPin className="h-4 w-4" />}
          title="강원 횡성"
          subtitle="이시돌농장"
        />
        <TrustBadge
          icon={<ShieldCheck className="h-4 w-4" />}
          title="전 성분"
          subtitle="항생제 불검출"
          highlight
        />
        <TrustBadge
          icon={<Thermometer className="h-4 w-4" />}
          title="평균 4.2°C"
          subtitle="콜드체인 유지"
        />
      </div>

      <div className="mx-5 mt-3 flex items-center justify-center gap-1 rounded-xl bg-white/60 py-2 text-[11px] text-brand-gray">
        <span>아래로 스와이프하여 전체 이력 보기</span>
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
      className={`rounded-2xl bg-white p-3 shadow-soft ${
        highlight ? "ring-1 ring-brand-green/20" : ""
      }`}
    >
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-lg ${
          highlight
            ? "bg-brand-green text-white"
            : "bg-brand-cream text-brand-green"
        }`}
      >
        {icon}
      </div>
      <div className="mt-2 text-[12px] font-bold text-brand-ink">{title}</div>
      <div className="mt-0.5 text-[11px] text-brand-gray">{subtitle}</div>
    </div>
  );
}

function PorkPackageIllustration() {
  return (
    <svg
      viewBox="0 0 200 120"
      className="h-[120px] w-full max-w-[260px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pkg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FAF7F2" />
          <stop offset="1" stopColor="#E5E3DE" />
        </linearGradient>
        <linearGradient id="meat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F29670" />
          <stop offset="1" stopColor="#E87A47" />
        </linearGradient>
      </defs>
      <rect
        x="24"
        y="18"
        width="152"
        height="90"
        rx="10"
        fill="url(#pkg)"
        stroke="#FAF7F2"
        strokeOpacity="0.4"
      />
      <rect
        x="38"
        y="34"
        width="124"
        height="58"
        rx="6"
        fill="url(#meat)"
        opacity="0.95"
      />
      <path
        d="M50 60 Q 70 44 92 58 T 150 56"
        stroke="#FAF7F2"
        strokeOpacity="0.65"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M54 74 Q 80 66 110 72 T 156 70"
        stroke="#FAF7F2"
        strokeOpacity="0.45"
        strokeWidth="2"
        fill="none"
      />
      <rect x="38" y="20" width="40" height="10" rx="3" fill="#2D5A3D" />
      <text
        x="58"
        y="28"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#FAF7F2"
        fontFamily="Inter, sans-serif"
      >
        MOMS &amp; BABY
      </text>
    </svg>
  );
}
