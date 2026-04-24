"use client";

import {
  Beef,
  Boxes,
  Clock,
  Info,
  Package,
  Scissors,
  Snowflake,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { formatKoreanDateTime } from "@/lib/format";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  processing: MockProduct["processing"];
};

export default function ProcessingTimeline({ processing }: Props) {
  const steps = [
    {
      icon: <Scissors className="h-4 w-4" strokeWidth={2.25} />,
      title: "도축",
      subtitle: `${processing.slaughterhouse} · HACCP 인증 도축장`,
      time: formatKoreanDateTime(processing.slaughterDateTime),
    },
    {
      icon: <Snowflake className="h-4 w-4" strokeWidth={2.25} />,
      title: `${processing.agingHours}시간 자연 숙성`,
      subtitle: "0~2°C 냉장 챔버에서 근섬유 숙성 진행",
      time: "2026년 4월 20일 ~ 4월 22일",
    },
    {
      icon: <Beef className="h-4 w-4" strokeWidth={2.25} />,
      title: "부위별 분류 작업",
      subtitle: processing.sortingLine,
      time: formatKoreanDateTime(processing.sortingDateTime),
    },
    {
      icon: <Package className="h-4 w-4" strokeWidth={2.25} />,
      title: `${processing.packagingType} 포장`,
      subtitle: `질소 ${processing.gasComposition.nitrogen}% + 산소 ${processing.gasComposition.oxygen}%`,
      time: formatKoreanDateTime(processing.packagingDateTime),
    },
    {
      icon: <Boxes className="h-4 w-4" strokeWidth={2.25} />,
      title: "출고 준비 완료",
      subtitle: "콜드체인 차량 상차 직전 온도 3.8°C 기록",
      time: formatKoreanDateTime(processing.shipmentReadyDateTime),
    },
  ];

  return (
    <section className="px-5 py-8">
      <SectionTitle
        eyebrow="STEP 2 · 가공"
        icon={<Scissors className="h-3.5 w-3.5" strokeWidth={2.25} />}
        title="투명하게 가공된 과정"
        subtitle="도축에서 출고까지 모든 시점을 분 단위로 기록해요."
      />

      <ol className="relative ml-[18px] border-l-[2px] border-dashed border-primary/25 pl-6">
        {steps.map((step, i) => (
          <li key={i} className="relative mb-3 last:mb-0">
            <span className="absolute -left-[35px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white ring-4 ring-white">
              {step.icon}
            </span>
            <div className="rounded-card border border-line bg-white p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <Clock className="h-3 w-3" strokeWidth={2.25} />
                <span className="tabular">{step.time}</span>
              </div>
              <h3 className="mt-1 text-[15px] font-bold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-1 text-[12.5px] leading-snug text-muted">
                {step.subtitle}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex items-start gap-2.5 rounded-card border border-warning/40 bg-warning-soft p-4">
        <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-xl bg-warning">
          <Info className="h-4 w-4 text-warning-ink" strokeWidth={2.5} />
        </div>
        <p className="pt-0.5 text-[12.5px] font-semibold leading-snug text-warning-ink">
          이 로트는 일반육과 교차 없이{" "}
          <span className="underline decoration-warning decoration-2 underline-offset-2">
            무항생제 전용 라인
          </span>
          에서만 가공되었어요.
        </p>
      </div>
    </section>
  );
}
