"use client";

import {
  Award,
  CheckCircle2,
  Home,
  Leaf,
  Lock,
  MapPin,
  Scale,
  Timer,
  Wheat,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  farm: MockProduct["farm"];
};

export default function FarmSection({ farm }: Props) {
  const currentYear = 2026;
  const certYears = currentYear - farm.certificationYear;

  return (
    <section className="overflow-hidden px-5 py-8">
      <SectionTitle
        eyebrow="STEP 1 · 사육"
        icon={<Home className="h-3.5 w-3.5" strokeWidth={2.25} />}
        title="어디서 자랐을까요?"
        subtitle="투명하게 기록된 한 팩의 출발점부터 살펴봐요."
      />

      <article className="overflow-hidden rounded-card border border-line bg-white">
        <div className="relative h-[160px] w-full overflow-hidden bg-primary">
          <FarmMapSVG />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/75 via-primary-dark/30 to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
            <div>
              <p className="flex items-center gap-1 text-[12px] font-semibold text-white/85">
                <MapPin className="h-3 w-3" strokeWidth={2.5} />
                {farm.location}
              </p>
              <h3 className="mt-1 text-[18px] font-bold tracking-tight text-white">
                {farm.name}
              </h3>
            </div>
            <div className="flex items-center gap-1 rounded-chip bg-white px-2.5 py-1 text-[11px] font-bold text-primary">
              <Award className="h-3 w-3" strokeWidth={2.5} />
              {certYears}년 연속 인증
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-3 rounded-card bg-primary-light p-3.5">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <Leaf className="h-4 w-4" strokeWidth={2.25} />
            </div>
            <div className="flex flex-col">
              <span className="text-[13.5px] font-bold text-primary-dark">
                무항생제 인증을 받았어요
              </span>
              <span className="mt-0.5 text-[12px] text-muted">
                {farm.certificationBody} · {farm.certificationYear}년 최초 취득
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <FarmStat
              icon={<Home className="h-4 w-4" strokeWidth={2.25} />}
              label="사육 두수"
              value={`약 ${farm.breedingCount.toLocaleString()}두`}
            />
            <FarmStat
              icon={<Timer className="h-4 w-4" strokeWidth={2.25} />}
              label="사육 기간"
              value={`평균 ${farm.breedingPeriod}개월`}
            />
            <FarmStat
              icon={<Scale className="h-4 w-4" strokeWidth={2.25} />}
              label="출하 체중"
              value={`평균 ${farm.shipmentWeight}kg`}
            />
            <FarmStat
              icon={<Wheat className="h-4 w-4" strokeWidth={2.25} />}
              label="사료"
              value="무항생제"
              description={farm.feed}
            />
          </div>

          <ul className="mt-4 flex flex-col gap-2">
            <HighlightBullet
              text={`콜레라·구제역 백신 외에 어떤 약도 쓰지 않았어요`}
            />
            <HighlightBullet
              icon={<Lock className="h-4 w-4 text-primary" strokeWidth={2.25} />}
              text="외부인의 농장 출입을 제한해요"
            />
            <HighlightBullet
              text={`최근 2년간 위반 기록 ${farm.recentViolations}건이에요`}
              accent
            />
          </ul>
        </div>
      </article>
    </section>
  );
}

function FarmStat({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description?: string;
}) {
  return (
    <div className="rounded-card border border-line bg-surface p-3.5">
      <div className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 text-[15px] font-bold leading-tight text-ink">
        {value}
      </div>
      {description && (
        <div className="mt-1 text-[11.5px] leading-snug text-muted">
          {description}
        </div>
      )}
    </div>
  );
}

function HighlightBullet({
  text,
  accent = false,
  icon,
}: {
  text: string;
  accent?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <li
      className={`flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-[13.5px] leading-snug ${
        accent
          ? "bg-primary-light font-semibold text-primary-dark"
          : "bg-surface text-ink"
      }`}
    >
      <span className="mt-0.5 flex-shrink-0">
        {icon ?? (
          <CheckCircle2
            className={`h-4 w-4 ${accent ? "text-primary" : "text-primary/70"}`}
            strokeWidth={2.25}
          />
        )}
      </span>
      <span>{text}</span>
    </li>
  );
}

function FarmMapSVG() {
  return (
    <svg
      viewBox="0 0 400 160"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="farmGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
          />
        </pattern>
        <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="1" stopColor="#6D28D9" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6D28D9" stopOpacity="0.7" />
          <stop offset="1" stopColor="#4C1D95" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#farmGrid)" />
      {/* far hills */}
      <path
        d="M0 95 Q 60 65 120 78 T 240 72 T 400 86 L 400 160 L 0 160 Z"
        fill="url(#hill1)"
      />
      {/* near hills */}
      <path
        d="M0 110 Q 80 88 160 96 T 320 92 T 400 106 L 400 160 L 0 160 Z"
        fill="url(#hill2)"
      />
      {/* trees / barn icons */}
      <g opacity="0.6">
        <circle cx="80" cy="110" r="3" fill="#FFFFFF" />
        <circle cx="120" cy="118" r="2.5" fill="#FFFFFF" />
        <circle cx="280" cy="115" r="3" fill="#FFFFFF" />
        <circle cx="340" cy="122" r="2.5" fill="#FFFFFF" />
      </g>
      {/* pulse marker */}
      <circle cx="210" cy="84" r="22" fill="rgba(255,255,255,0.12)" />
      <circle cx="210" cy="84" r="14" fill="rgba(255,255,255,0.22)" />
      <circle cx="210" cy="84" r="8" fill="#FFFFFF" />
      <circle cx="210" cy="84" r="4" fill="#7C3AED" />
    </svg>
  );
}
