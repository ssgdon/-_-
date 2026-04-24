"use client";

import { useState } from "react";
import {
  Beaker,
  CheckCircle2,
  FileDown,
  FlaskConical,
  ShieldCheck,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { formatKoreanDate } from "@/lib/format";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  safety: MockProduct["safetyTest"];
};

export default function SafetyTestSection({ safety }: Props) {
  const [toast, setToast] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    setToast(true);
    setTimeout(() => setToast(false), 2400);
  };

  return (
    <section className="relative bg-brand-green px-5 py-12 text-brand-cream">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand-cream to-transparent opacity-0" />

      <div className="mb-4 flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold tracking-wider text-brand-orange uppercase">
          Step 3 · 안전성 검증
        </span>
        <h2 className="text-[20px] font-bold leading-tight tracking-tight text-white text-balance">
          🔬 실제 검사 수치를 공개합니다
        </h2>
        <p className="text-[13px] leading-relaxed text-brand-cream/70 text-balance">
          "인증 마크"가 아닌, "실측 데이터"로 안전성을 증명합니다.
        </p>
      </div>

      <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm ring-1 ring-white/15">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-green">
              <FlaskConical className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[13px] font-bold text-white">
                {safety.agency}
              </div>
              <div className="text-[10.5px] text-brand-cream/70">
                공인 시험·검사 기관
              </div>
            </div>
          </div>
          <span className="tabular rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white">
            {formatKoreanDate(safety.testDate)}
          </span>
        </div>
        <div className="mt-3 rounded-xl bg-white/5 px-3 py-2 text-[11.5px] text-brand-cream/80">
          <span className="font-semibold text-white">분석 방법:</span>{" "}
          {safety.method}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        <Stat label="항생제" value={safety.categories.antibiotics} unit="종" />
        <Stat label="호르몬" value={safety.categories.hormones} unit="종" />
        <Stat label="기타 약물" value={safety.categories.otherDrugs} unit="종" />
        <Stat
          label="총 검사"
          value={safety.totalItems}
          unit="종"
          highlight
        />
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl bg-white text-brand-ink shadow-card">
        <div className="flex items-center gap-3 bg-gradient-to-r from-brand-green/10 to-brand-orange/10 p-5">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-brand-green">
              검사 결과
            </div>
            <div className="text-[20px] font-bold leading-tight text-brand-ink">
              {safety.overallResult}
            </div>
          </div>
        </div>

        <ul className="divide-y divide-brand-grayLight/50">
          {safety.detailResults.map((item, i) => (
            <li
              key={i}
              className="flex items-center justify-between px-5 py-3.5"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4.5 w-4.5 flex-shrink-0 text-brand-green" />
                <div>
                  <div className="text-[13.5px] font-semibold text-brand-ink">
                    {item.name}
                  </div>
                  {item.LOD !== "-" && (
                    <div className="tabular text-[10.5px] text-brand-gray">
                      검출한계 {item.LOD}
                    </div>
                  )}
                </div>
              </div>
              <span className="rounded-full bg-brand-green/10 px-2.5 py-1 text-[11px] font-bold text-brand-green">
                {item.result}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 bg-brand-cream px-5 py-3 text-[11.5px] text-brand-gray">
          <Beaker className="h-3.5 w-3.5 text-brand-green" />
          <span>{safety.complianceRate}</span>
        </div>
      </div>

      <a
        href="#"
        onClick={handleDownload}
        className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-brand-orange px-4 py-3.5 text-[14px] font-bold text-white shadow-card transition active:scale-[0.98]"
      >
        <FileDown className="h-4 w-4" />
        공식 분석 리포트 PDF 다운로드
      </a>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-6">
          <div className="rounded-full bg-brand-ink/90 px-4 py-2.5 text-[12.5px] font-medium text-white shadow-card animate-fade-in">
            데모 버전입니다. 실제 서비스에서는 공인 리포트가 제공됩니다.
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  highlight = false,
}: {
  label: string;
  value: number;
  unit: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-3 text-center ${
        highlight
          ? "bg-brand-orange text-white"
          : "bg-white/10 text-brand-cream ring-1 ring-white/10"
      }`}
    >
      <div
        className={`text-[10.5px] ${highlight ? "text-white/85" : "text-brand-cream/70"}`}
      >
        {label}
      </div>
      <div className="mt-1 tabular text-[20px] font-bold leading-none">
        {value}
        <span
          className={`ml-0.5 text-[11px] font-semibold ${
            highlight ? "text-white/85" : "text-brand-cream/70"
          }`}
        >
          {unit}
        </span>
      </div>
    </div>
  );
}
