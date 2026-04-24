"use client";

import { useState } from "react";
import { CalendarCheck, ShoppingBag } from "lucide-react";

export default function BottomCTA() {
  const [toast, setToast] = useState<string | null>(null);

  const show = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  return (
    <>
      <div className="sticky bottom-0 left-0 right-0 z-40 border-t border-brand-grayLight/70 bg-brand-cream/95 px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => show("구독 신청 페이지는 준비 중입니다.")}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-brand-orange px-4 py-3.5 text-[14px] font-bold text-white shadow-soft transition active:scale-[0.98]"
          >
            <ShoppingBag className="h-4 w-4" />
            슭돈 맘스 구독하기
          </button>
          <button
            type="button"
            onClick={() => show("이화여대 슭돈 본점 · 서대문구 이화여대길")}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-brand-green/40 bg-white px-4 py-3.5 text-[14px] font-bold text-brand-green transition active:scale-[0.98]"
          >
            <CalendarCheck className="h-4 w-4" />
            매장 방문 예약
          </button>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[100px] z-50 flex justify-center px-6">
          <div className="rounded-full bg-brand-ink/90 px-4 py-2.5 text-[12.5px] font-medium text-white shadow-card animate-fade-in text-balance text-center">
            {toast}
          </div>
        </div>
      )}
    </>
  );
}
