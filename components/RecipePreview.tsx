"use client";

import { ChevronRight, Clock, UtensilsCrossed } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  recipes: MockProduct["recipes"];
};

const recipeColors = [
  "from-[#F5E6D3] to-[#F0D8BC]",
  "from-[#E6F0E8] to-[#CEE2D4]",
  "from-[#F8D8C4] to-[#F2B894]",
];

export default function RecipePreview({ recipes }: Props) {
  return (
    <section className="px-5 py-10">
      <SectionTitle
        eyebrow="레시피"
        title="🍲 맞춤 추천 레시피"
        subtitle="영양·시기에 맞춰 전문가가 큐레이션한 조리법을 확인하세요."
      />

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar -mx-5 px-5 snap-x snap-mandatory">
        {recipes.map((recipe, i) => (
          <article
            key={i}
            className="relative flex-shrink-0 basis-[64%] snap-start overflow-hidden rounded-3xl bg-white shadow-soft"
          >
            <div
              className={`h-[120px] bg-gradient-to-br ${recipeColors[i % recipeColors.length]} relative`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <UtensilsCrossed className="h-10 w-10 text-brand-ink/20" />
              </div>
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-green">
                {recipe.category}
              </span>
            </div>
            <div className="p-3.5">
              <h3 className="text-[13.5px] font-bold leading-tight text-brand-ink text-balance">
                {recipe.title}
              </h3>
              <div className="mt-2 flex items-center justify-between">
                <span className="tabular flex items-center gap-1 text-[11px] text-brand-gray">
                  <Clock className="h-3 w-3" />
                  {recipe.time}
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-brand-gray" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
