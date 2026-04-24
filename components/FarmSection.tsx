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
    <section className="px-5 py-8">
      <SectionTitle
        eyebrow="STEP 1 · 사육"
        icon={<Home className="h-3.5 w-3.5" strokeWidth={2.25} />}
        title="이 고기가 자란 곳"
        subtitle="농장 단위부터 투명하게 기록된 원료의 출발점이에요."
      />

      <article className="overflow-hidden rounded-card border border-line bg-white">
        <div className="relative h-[140px] w-full overflow-hidden bg-primary">
          <FarmMapSVG />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <div>
              <p className="flex items-center gap-1 text-[11px] font-semibold text-white/85">
                <MapPin className="h-3 w-3" strokeWidth={2.5} />
                {farm.location}
              </p>
              <h3 className="mt-1 text-[17px] font-bold tracking-tight text-white">
                {farm.name}
              </h3>
            </div>
            <div className="flex items-center gap-1 rounded-chip bg-white px-2.5 py-1 text-[10.5px] font-bold text-primary">
              <Award className="h-3 w-3" strokeWidth={2.5} />
              {certYears}년 연속 인증
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2.5 rounded-card bg-primary-light p-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <Leaf className="h-4 w-4" strokeWidth={2.25} />
            </div>
            <div className="flex flex-col">
              <span className="text-[12.5px] font-bold text-primary-dark">
                무항생제 인증
              </span>
              <span className="text-[11px] text-muted">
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
              value="무항생제 인증"
              description={farm.feed}
            />
          </div>

          <ul className="mt-4 flex flex-col gap-2">
            <HighlightBullet
              text={`특정 질병(${farm.vaccineHistory.join("·")}) 백신 외 일체 주사 기록 없음`}
            />
            <HighlightBullet
              icon={<Lock className="h-4 w-4 text-primary" strokeWidth={2.25} />}
              text="외부인 출입 제한 농장 (방역 절차 필수)"
            />
            <HighlightBullet
              text={`최근 2년 위반 이력 ${farm.recentViolations}건`}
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
    <div className="rounded-card border border-line bg-surface p-3">
      <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 text-[14px] font-bold leading-tight text-ink">
        {value}
      </div>
      {description && (
        <div className="mt-1 text-[11px] leading-snug text-muted">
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
      className={`flex items-start gap-2 rounded-xl px-3 py-2.5 text-[12.5px] leading-snug ${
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
      viewBox="0 0 400 140"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="400" height="140" fill="url(#grid)" />
      <path
        d="M0 90 Q 60 60 120 72 T 240 66 T 400 80 L 400 140 L 0 140 Z"
        fill="rgba(109, 40, 217, 0.55)"
      />
      <path
        d="M0 100 Q 80 80 160 88 T 320 84 T 400 98 L 400 140 L 0 140 Z"
        fill="rgba(109, 40, 217, 0.75)"
      />
      <circle cx="210" cy="76" r="6" fill="#FFFFFF" />
      <circle cx="210" cy="76" r="3" fill="#7C3AED" />
      <circle
        cx="210"
        cy="76"
        r="11"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <circle
        cx="210"
        cy="76"
        r="16"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
    </svg>
  );
}
