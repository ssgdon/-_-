"use client";

import { Quote, Stethoscope } from "lucide-react";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  comment: MockProduct["expertComment"];
};

export default function ExpertComment({ comment }: Props) {
  return (
    <section className="overflow-hidden px-5 pb-2">
      <article className="relative overflow-hidden rounded-card border border-primary/15 bg-primary-light/60 p-5">
        <Quote
          className="absolute right-4 top-4 h-12 w-12 text-primary/15"
          strokeWidth={1.5}
        />
        <div className="relative">
          <p className="text-[16px] font-semibold leading-relaxed text-ink text-balance">
            “{comment.text}”
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
              <Stethoscope className="h-4 w-4" strokeWidth={2.25} />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-ink">
                {comment.doctorName} {comment.position}
              </div>
              <div className="text-[12px] text-muted">
                {comment.clinic} · 자문의
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
