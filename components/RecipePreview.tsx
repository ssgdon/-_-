"use client";

import { ChevronRight, Clock, UtensilsCrossed } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  recipes: MockProduct["recipes"];
};

const recipeStyles = [
  {
    bg: "bg-primary-light",
    icon: "text-primary",
    pattern: "radial-gradient(at 30% 20%, rgba(255,255,255,0.7), transparent 60%)",
  },
  {
    bg: "bg-warning-soft",
    icon: "text-warning-ink",
    pattern: "radial-gradient(at 30% 20%, rgba(255,255,255,0.7), transparent 60%)",
  },
  {
    bg: "bg-surface",
    icon: "text-muted",
    pattern: "radial-gradient(at 30% 20%, rgba(255,255,255,0.7), transparent 60%)",
  },
];

export default function RecipePreview({ recipes }: Props) {
  return (
    <section className="overflow-hidden px-5 py-8">
      <SectionTitle
        eyebrow="레시피"
        icon={<UtensilsCrossed className="h-3.5 w-3.5" strokeWidth={2.25} />}
        title="산모와 아기에게 맞춰드릴게요"
        subtitle="영양과 시기에 맞춰 전문가가 큐레이션한 조리법을 확인해보세요."
      />

      <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
        {recipes.map((recipe, i) => {
          const style = recipeStyles[i % recipeStyles.length];
          return (
            <article
              key={i}
              className="relative w-[68%] flex-shrink-0 snap-start overflow-hidden rounded-card border border-line bg-white"
            >
              <div
                className={`relative h-[140px] ${style.bg}`}
                style={{ backgroundImage: style.pattern }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <UtensilsCrossed
                    className={`h-14 w-14 ${style.icon}`}
                    strokeWidth={1.5}
                  />
                </div>
                <span className="absolute left-3 top-3 rounded-chip bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary-dark">
                  {recipe.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold leading-tight text-ink text-balance">
                  {recipe.title}
                </h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="tabular flex items-center gap-1 text-[12px] font-medium text-muted">
                    <Clock className="h-3.5 w-3.5" strokeWidth={2.25} />
                    {recipe.time}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-subtle"
                    strokeWidth={2.25}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
