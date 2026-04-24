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
    <section className="px-5 py-10">
      <SectionTitle
        eyebrow="Step 1 · 사육"
        title="🏡 이 고기가 자란 곳"
        subtitle="농장 단위부터 투명하게 기록된 원료의 출발점입니다."
      />

      <article className="overflow-hidden rounded-3xl bg-white shadow-card">
        <div className="relative h-[140px] w-full overflow-hidden bg-gradient-to-br from-brand-greenLight/80 to-brand-green">
          <FarmMapSVG />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-green/60 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <div>
              <p className="flex items-center gap-1 text-[11px] font-semibold text-brand-cream/90">
                <MapPin className="h-3 w-3" />
                {farm.location}
              </p>
              <h3 className="mt-0.5 text-[17px] font-bold text-white">
                {farm.name}
              </h3>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-brand-orange px-2.5 py-1 text-[10px] font-bold text-white shadow">
              <Award className="h-3 w-3" />
              {certYears}년 연속 인증
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 rounded-2xl bg-brand-green/5 p-3">
            <Leaf className="h-5 w-5 flex-shrink-0 text-brand-green" />
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-brand-green">
                무항생제 인증
              </span>
              <span className="text-[11px] text-brand-gray">
                {farm.certificationBody} · {farm.certificationYear}년 최초 취득
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <FarmStat
              icon={<Home className="h-4 w-4" />}
              label="사육 두수"
              value={`약 ${farm.breedingCount.toLocaleString()}두`}
            />
            <FarmStat
              icon={<Timer className="h-4 w-4" />}
              label="사육 기간"
              value={`평균 ${farm.breedingPeriod}개월`}
            />
            <FarmStat
              icon={<Scale className="h-4 w-4" />}
              label="출하 체중"
              value={`평균 ${farm.shipmentWeight}kg`}
            />
            <FarmStat
              icon={<Wheat className="h-4 w-4" />}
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
              icon={<Lock className="h-4 w-4 text-brand-green" />}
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
    <div className="rounded-2xl border border-brand-grayLight/60 bg-brand-cream/40 p-3">
      <div className="flex items-center gap-1.5 text-[11px] font-medium text-brand-gray">
        <span className="text-brand-green">{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 text-[14px] font-bold text-brand-ink">{value}</div>
      {description && (
        <div className="mt-0.5 text-[11px] text-brand-gray leading-snug">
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
          ? "bg-brand-green/8 text-brand-green font-semibold"
          : "bg-brand-cream/50 text-brand-ink"
      }`}
    >
      <span className="mt-0.5 flex-shrink-0">
        {icon ?? (
          <CheckCircle2
            className={`h-4 w-4 ${accent ? "text-brand-green" : "text-brand-green/80"}`}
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
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="400" height="140" fill="url(#grid)" />
      <path
        d="M0 90 Q 60 60 120 72 T 240 66 T 400 80 L 400 140 L 0 140 Z"
        fill="rgba(30, 63, 42, 0.6)"
      />
      <path
        d="M0 100 Q 80 80 160 88 T 320 84 T 400 98 L 400 140 L 0 140 Z"
        fill="rgba(30, 63, 42, 0.75)"
      />
      <circle cx="210" cy="76" r="6" fill="#E87A47" />
      <circle
        cx="210"
        cy="76"
        r="11"
        fill="none"
        stroke="#E87A47"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <circle
        cx="210"
        cy="76"
        r="16"
        fill="none"
        stroke="#E87A47"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
    </svg>
  );
}
