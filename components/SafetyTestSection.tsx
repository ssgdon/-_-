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
    <section className="relative bg-primary px-5 py-10 text-white">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-dark/40 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-primary-400/20 blur-3xl" />

      <div className="relative mb-5 flex flex-col gap-2">
        <span className="inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/85">
          <FlaskConical className="h-3.5 w-3.5" strokeWidth={2.25} />
          STEP 3 · 안전성 검증
        </span>
        <h2 className="text-[22px] font-bold leading-[1.3] tracking-tight text-white text-balance">
          실제 검사 수치를 공개해요
        </h2>
        <p className="text-[14px] leading-relaxed text-white/75 text-balance">
          ‘인증 마크’가 아닌, ‘실측 데이터’로 안전성을 증명합니다.
        </p>
      </div>

      <div className="relative rounded-card bg-white/12 p-4 ring-1 ring-white/20 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-primary">
              <FlaskConical className="h-4 w-4" strokeWidth={2.25} />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-white">
                {safety.agency}
              </div>
              <div className="text-[11px] text-white/70">공인 시험·검사 기관</div>
            </div>
          </div>
          <span className="tabular rounded-chip bg-white/15 px-2.5 py-1 text-[10.5px] font-semibold text-white">
            {formatKoreanDate(safety.testDate)}
          </span>
        </div>
        <div className="mt-3 rounded-xl bg-white/8 px-3 py-2 text-[11.5px] text-white/80">
          <span className="font-semibold text-white">분석 방법:</span>{" "}
          {safety.method}
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-4 gap-2">
        <Stat label="항생제" value={safety.categories.antibiotics} unit="종" />
        <Stat label="호르몬" value={safety.categories.hormones} unit="종" />
        <Stat label="기타 약물" value={safety.categories.otherDrugs} unit="종" />
        <Stat label="총 검사" value={safety.totalItems} unit="종" highlight />
      </div>

      <div className="relative mt-5 overflow-hidden rounded-card bg-white text-ink shadow-card">
        <div className="flex items-center gap-3 bg-primary-light p-5">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <ShieldCheck className="h-6 w-6" strokeWidth={2.25} />
          </div>
          <div>
            <div className="text-[12px] font-semibold tracking-wide text-primary-dark">
              검사 결과
            </div>
            <div className="mt-0.5 text-[20px] font-bold leading-tight text-ink">
              {safety.overallResult}
            </div>
          </div>
        </div>

        <ul className="divide-y divide-line">
          {safety.detailResults.map((item, i) => (
            <li
              key={i}
              className="flex items-center justify-between px-5 py-3.5"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className="h-4 w-4 flex-shrink-0 text-primary"
                  strokeWidth={2.5}
                />
                <div>
                  <div className="text-[13.5px] font-semibold text-ink">
                    {item.name}
                  </div>
                  {item.LOD !== "-" && (
                    <div className="tabular text-[10.5px] text-muted">
                      검출한계 {item.LOD}
                    </div>
                  )}
                </div>
              </div>
              <span className="rounded-chip bg-primary-light px-2.5 py-1 text-[11px] font-bold text-primary-dark">
                {item.result}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 bg-surface px-5 py-3 text-[11.5px] text-muted">
          <Beaker className="h-3.5 w-3.5 text-primary" strokeWidth={2.25} />
          <span>{safety.complianceRate}</span>
        </div>
      </div>

      <a
        href="#"
        onClick={handleDownload}
        className="relative mt-4 flex items-center justify-center gap-2 rounded-btn bg-white px-4 py-3.5 text-[14px] font-bold text-primary transition active:scale-[0.98]"
      >
        <FileDown className="h-4 w-4" strokeWidth={2.5} />
        공식 분석 리포트 PDF 다운로드
      </a>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-6">
          <div className="rounded-chip bg-ink/90 px-4 py-2.5 text-[12.5px] font-medium text-white shadow-card animate-fade-in">
            데모 버전이에요. 실제 서비스에서는 공인 리포트가 제공됩니다.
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
      className={`rounded-card p-3 text-center ${
        highlight
          ? "bg-white text-primary"
          : "bg-white/10 text-white ring-1 ring-white/15"
      }`}
    >
      <div
        className={`text-[10.5px] font-medium ${
          highlight ? "text-primary/70" : "text-white/70"
        }`}
      >
        {label}
      </div>
      <div className="tabular mt-1 text-[20px] font-bold leading-none">
        {value}
        <span
          className={`ml-0.5 text-[11px] font-semibold ${
            highlight ? "text-primary/70" : "text-white/70"
          }`}
        >
          {unit}
        </span>
      </div>
    </div>
  );
}
