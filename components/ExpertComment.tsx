"use client";

import { Quote, Stethoscope } from "lucide-react";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  comment: MockProduct["expertComment"];
};

export default function ExpertComment({ comment }: Props) {
  return (
    <section className="px-5 pb-4">
      <article className="relative overflow-hidden rounded-3xl bg-brand-green/8 p-5 ring-1 ring-brand-green/15">
        <Quote className="absolute right-4 top-4 h-12 w-12 text-brand-green/15" />
        <div className="relative">
          <p className="text-[14.5px] font-semibold leading-relaxed text-brand-ink text-balance">
            "{comment.text}"
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-green text-white">
              <Stethoscope className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[12.5px] font-bold text-brand-ink">
                {comment.doctorName} {comment.position}
              </div>
              <div className="text-[11px] text-brand-gray">
                {comment.clinic} · 자문의
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
