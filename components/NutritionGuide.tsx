"use client";

import { Baby, Droplet, Flame, Utensils } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  nutrition: MockProduct["nutrition"];
};

export default function NutritionGuide({ nutrition }: Props) {
  return (
    <section className="px-5 py-10">
      <SectionTitle
        eyebrow="Step 5 · 섭취 가이드"
        title="🤰 임산부를 위한 가이드"
        subtitle="영양소 함량과 권장 섭취량을 한눈에 확인하세요."
      />

      <div className="overflow-hidden rounded-3xl bg-white shadow-card">
        <div className="flex items-center gap-3 bg-gradient-to-r from-brand-orange/15 via-brand-cream to-brand-green/10 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-white">
            <Baby className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-brand-orange">
              일일 권장 섭취량
            </div>
            <div className="tabular text-[18px] font-bold text-brand-ink">
              {nutrition.recommendedDailyIntake}
              <span className="ml-1 text-[11px] font-medium text-brand-gray">
                (100g당 기준)
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-brand-grayLight/60">
          <NutrientCell
            icon={<Droplet className="h-4 w-4" />}
            label="철분"
            value={nutrition.ironPer100g}
            unit="mg"
            accent="text-red-500 bg-red-500/10"
          />
          <NutrientCell
            icon={<Utensils className="h-4 w-4" />}
            label="단백질"
            value={nutrition.proteinPer100g}
            unit="g"
            accent="text-brand-green bg-brand-green/10"
          />
          <NutrientCell
            icon={<Flame className="h-4 w-4" />}
            label="지방"
            value={nutrition.fatPer100g}
            unit="g"
            accent="text-brand-orange bg-brand-orange/10"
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
  accent,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  accent: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 p-4 text-center">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${accent}`}
      >
        {icon}
      </div>
      <div className="text-[11px] text-brand-gray">{label}</div>
      <div className="tabular text-[18px] font-bold text-brand-ink leading-none">
        {value}
        <span className="ml-0.5 text-[11px] font-semibold text-brand-gray">
          {unit}
        </span>
      </div>
      {sub && (
        <span className="rounded-full bg-brand-cream px-2 py-0.5 text-[9.5px] font-semibold text-brand-gray">
          {sub}
        </span>
      )}
    </div>
  );
}
