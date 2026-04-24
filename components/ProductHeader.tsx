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
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary-dark/40 blur-2xl" />
        <div className="absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-primary-400/30 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-1 rounded-chip bg-white/15 px-2.5 py-1 text-[11px] font-semibold tracking-tight text-white backdrop-blur-sm">
            <ShieldCheck className="h-3 w-3" />
            맘스 전용 라인
          </span>
          <h1 className="mt-3 text-[24px] font-bold leading-[1.3] tracking-tight text-balance">
            {product.productName}
          </h1>
          <p className="mt-1.5 text-[13px] font-medium text-white/80">
            {product.weight} · 냉장 4°C 이하 보관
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
          title="전 성분"
          subtitle="항생제 불검출"
          highlight
        />
        <TrustBadge
          icon={<Thermometer className="h-4 w-4" strokeWidth={2.25} />}
          title="평균 4.2°C"
          subtitle="콜드체인 유지"
        />
      </div>

      <div className="mx-5 mt-4 mb-2 flex items-center justify-center gap-1.5 text-[11px] font-medium text-subtle">
        <span>아래로 스크롤하여 전체 이력을 확인하세요</span>
        <span className="animate-pulse-slow text-primary">↓</span>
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
      className={`rounded-card border p-3 transition ${
        highlight
          ? "border-primary/30 bg-primary-light"
          : "border-line bg-white"
      }`}
    >
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-xl ${
          highlight ? "bg-primary text-white" : "bg-surface text-primary"
        }`}
      >
        {icon}
      </div>
      <div className="mt-2 text-[12px] font-bold text-ink">{title}</div>
      <div className="mt-0.5 text-[11px] text-muted">{subtitle}</div>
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
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="meat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FECACA" />
          <stop offset="1" stopColor="#F87171" />
        </linearGradient>
      </defs>
      <rect
        x="24"
        y="18"
        width="152"
        height="90"
        rx="14"
        fill="url(#pkg)"
        stroke="#FFFFFF"
        strokeOpacity="0.4"
      />
      <rect
        x="38"
        y="34"
        width="124"
        height="58"
        rx="8"
        fill="url(#meat)"
        opacity="0.95"
      />
      <path
        d="M50 60 Q 70 44 92 58 T 150 56"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M54 74 Q 80 66 110 72 T 156 70"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="2"
        fill="none"
      />
      <rect x="38" y="20" width="56" height="11" rx="4" fill="#6D28D9" />
      <text
        x="66"
        y="28.5"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#FFFFFF"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.6"
      >
        MOMS &amp; BABY
      </text>
    </svg>
  );
}
