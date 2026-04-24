"use client";

import { Baby, Droplet, Flame, Utensils } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  nutrition: MockProduct["nutrition"];
};

export default function NutritionGuide({ nutrition }: Props) {
  return (
    <section className="px-5 py-8">
      <SectionTitle
        eyebrow="STEP 5 · 섭취 가이드"
        icon={<Baby className="h-3.5 w-3.5" strokeWidth={2.25} />}
        title="임산부를 위한 가이드"
        subtitle="영양소 함량과 권장 섭취량을 한눈에 확인하실 수 있어요."
      />

      <div className="overflow-hidden rounded-card border border-line bg-white">
        <div className="flex items-center gap-3 bg-primary-light p-4">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <Baby className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <div className="text-[11.5px] font-semibold text-primary-dark">
              일일 권장 섭취량
            </div>
            <div className="tabular mt-0.5 text-[18px] font-bold leading-none text-ink">
              {nutrition.recommendedDailyIntake}
              <span className="ml-1.5 text-[11px] font-medium text-muted">
                (100g당 기준)
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-line">
          <NutrientCell
            icon={<Droplet className="h-4 w-4" strokeWidth={2.25} />}
            label="철분"
            value={nutrition.ironPer100g}
            unit="mg"
            iconClass="bg-primary-light text-primary"
          />
          <NutrientCell
            icon={<Utensils className="h-4 w-4" strokeWidth={2.25} />}
            label="단백질"
            value={nutrition.proteinPer100g}
            unit="g"
            iconClass="bg-primary text-white"
          />
          <NutrientCell
            icon={<Flame className="h-4 w-4" strokeWidth={2.25} />}
            label="지방"
            value={nutrition.fatPer100g}
            unit="g"
            iconClass="bg-warning-soft text-warning-ink"
            sub="저지방"
          />
        </div>
      </div>
    </section>
  );
}

function NutrientCell({
  icon,
  label,
  value,
  unit,
  iconClass,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  iconClass: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 p-4 text-center">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconClass}`}
      >
        {icon}
      </div>
      <div className="text-[11px] font-medium text-muted">{label}</div>
      <div className="tabular text-[18px] font-bold leading-none text-ink">
        {value}
        <span className="ml-0.5 text-[11px] font-semibold text-muted">
          {unit}
        </span>
      </div>
      {sub && (
        <span className="rounded-chip bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted">
          {sub}
        </span>
      )}
    </div>
  );
}
