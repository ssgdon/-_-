"use client";

import { useState } from "react";
import {
  Beaker,
  CheckCircle2,
  ChevronDown,
  FileDown,
  FlaskConical,
  Heart,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { formatKoreanDate } from "@/lib/format";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  safety: MockProduct["safetyTest"];
};

type RiskCard = {
  key: string;
  title: string;
  icon: React.ReactNode;
  why: string;
  detected: number;
  limit: number;
  unit: string;
};

export default function SafetyTestSection({ safety }: Props) {
  const [toast, setToast] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    setToast(true);
    setTimeout(() => setToast(false), 2400);
  };

  const cards: RiskCard[] = [
    {
      key: "antibiotic",
      title: "항생제",
      icon: <Pill className="h-5 w-5" strokeWidth={2.25} />,
      why: "오래 노출되면 내성균이 생겨, 정작 아플 때 항생제가 듣지 않을 수 있어요.",
      detected: 0,
      limit: 0.002,
      unit: "mg/kg",
    },
    {
      key: "hormone",
      title: "성장호르몬",
      icon: <Sparkles className="h-5 w-5" strokeWidth={2.25} />,
      why: "태아의 호르몬 균형에 영향을 줄 수 있어요. 임신 중엔 가장 조심해야 할 성분이에요.",
      detected: 0,
      limit: 0.001,
      unit: "mg/kg",
    },
    {
      key: "drug",
      title: "잔류 약물",
      icon: <Heart className="h-5 w-5" strokeWidth={2.25} />,
      why: "임신 중엔 간 기능이 더 예민해서, 아주 적은 잔류량도 몸에 부담이 될 수 있어요.",
      detected: 0,
      limit: 0.05,
      unit: "mg/kg",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-primary px-5 py-10 text-white">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary-dark/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-primary-400/25 blur-3xl" />

      <div className="relative mb-6 flex flex-col gap-2.5">
        <span className="inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/80">
          <FlaskConical className="h-3.5 w-3.5" strokeWidth={2.25} />
          STEP 3 · 안전성
        </span>
        <h2 className="text-[26px] font-bold leading-[1.25] tracking-tight text-white text-balance">
          임신 중에 꼭 피해야 할
          <br />
          3가지, 모두 0이에요
        </h2>
        <p className="text-[15px] leading-relaxed text-white/80 text-balance">
          KOTITI 시험연구원에서 83종을 검사했고, 이 한 팩에선 한 가지도
          나오지 않았어요.
        </p>
      </div>

      <div className="relative mb-5 flex items-center justify-between rounded-card bg-white/12 p-4 backdrop-blur-sm ring-1 ring-white/15">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <div className="text-[14px] font-bold leading-tight text-white">
              {safety.agency}
            </div>
            <div className="text-[12px] text-white/70">
              공인 시험·검사 기관
            </div>
          </div>
        </div>
        <span className="tabular rounded-chip bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
          {formatKoreanDate(safety.testDate)}
        </span>
      </div>

      <div className="relative -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
        {cards.map((c) => (
          <RiskSwipeCard key={c.key} card={c} />
        ))}
      </div>

      <p className="relative mt-3 text-center text-[12px] font-medium text-white/70">
        ← 좌우로 넘기며 확인하세요 →
      </p>

      <div className="relative mt-6 overflow-hidden rounded-card bg-white text-ink shadow-card">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="flex w-full items-center gap-3 bg-primary-light px-5 py-4 text-left"
        >
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <ShieldCheck className="h-6 w-6" strokeWidth={2.25} />
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-semibold tracking-wide text-primary-dark">
              종합 결과
            </div>
            <div className="mt-0.5 text-[20px] font-bold leading-tight text-ink">
              {safety.overallResult}
            </div>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-primary-dark transition-transform ${expanded ? "rotate-180" : ""}`}
            strokeWidth={2.25}
          />
        </button>

        {expanded && (
          <>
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
                      <div className="text-[14px] font-semibold text-ink">
                        {item.name}
                      </div>
                      {item.LOD !== "-" && (
                        <div className="tabular text-[11px] text-muted">
                          검출 한도 {item.LOD}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="rounded-chip bg-primary-light px-2.5 py-1 text-[12px] font-bold text-primary-dark">
                    {item.result}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 bg-surface px-5 py-3 text-[12px] text-muted">
              <Beaker className="h-3.5 w-3.5 text-primary" strokeWidth={2.25} />
              <span>{safety.complianceRate}</span>
            </div>
          </>
        )}
      </div>

      <a
        href="#"
        onClick={handleDownload}
        className="relative mt-4 flex items-center justify-center gap-2 rounded-btn bg-white px-4 py-4 text-[15px] font-bold text-primary transition active:scale-[0.98]"
      >
        <FileDown className="h-4 w-4" strokeWidth={2.5} />
        공식 분석 리포트 PDF 받기
      </a>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-6">
          <div className="rounded-chip bg-ink/90 px-4 py-2.5 text-[13px] font-medium text-white shadow-card animate-fade-in">
            데모 버전이에요. 실제 서비스에선 공인 리포트가 함께 가요.
          </div>
        </div>
      )}
    </section>
  );
}

function RiskSwipeCard({ card }: { card: RiskCard }) {
  const ratio = card.limit > 0 ? Math.min(card.detected / card.limit, 1) : 0;
  const safe = card.detected === 0;
  return (
    <article className="flex w-[78%] flex-shrink-0 snap-start flex-col gap-4 rounded-card bg-white p-5 text-ink shadow-card">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-light text-primary">
            {card.icon}
          </div>
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wide text-primary-dark">
              피해야 해요
            </div>
            <div className="text-[18px] font-bold leading-tight text-ink">
              {card.title}
            </div>
          </div>
        </div>
        {safe && (
          <span className="inline-flex items-center gap-1 rounded-chip bg-primary px-2.5 py-1 text-[11px] font-bold text-white">
            <CheckCircle2 className="h-3 w-3" strokeWidth={2.5} />
            안전
          </span>
        )}
      </div>

      <p className="text-[14px] leading-relaxed text-muted">{card.why}</p>

      <div className="rounded-card bg-surface p-3.5">
        <div className="flex items-center justify-between text-[11px] font-medium text-muted">
          <span>이 팩에서 검출</span>
          <span>허용 한도 {card.limit}{card.unit}</span>
        </div>
        <div className="relative mt-2 h-2.5 overflow-hidden rounded-chip bg-line">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-primary/15" />
          <div className="absolute inset-y-0 left-1/2 right-0 bg-warning/30" />
          <div
            className="absolute top-1/2 h-4 w-4 -translate-y-1/2 -translate-x-1/2 rounded-full border-[3px] border-white bg-primary shadow-sm"
            style={{ left: `${ratio * 100}%` }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="tabular text-[15px] font-bold text-primary">
            {safe ? "0" : card.detected}
            <span className="ml-0.5 text-[11px] font-medium text-muted">
              {card.unit}
            </span>
          </span>
          <span className="rounded-chip bg-primary-light px-2 py-0.5 text-[11px] font-bold text-primary-dark">
            {safe ? "허용 한도의 0%" : `허용 한도의 ${(ratio * 100).toFixed(0)}%`}
          </span>
        </div>
      </div>
    </article>
  );
}
