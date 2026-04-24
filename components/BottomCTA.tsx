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
      <div className="sticky bottom-0 left-0 right-0 z-40 border-t border-line bg-white/95 px-5 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 shadow-cta backdrop-blur">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => show("구독 신청 페이지는 준비 중이에요.")}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-btn bg-primary px-4 py-4 text-[15px] font-semibold text-white transition active:scale-[0.98] active:bg-primary-dark"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={2.25} />
            슭돈 맘스 구독하기
          </button>
          <button
            type="button"
            onClick={() => show("이화여대 슭돈 본점 · 서대문구 이화여대길")}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-btn border border-line bg-white px-4 py-4 text-[15px] font-semibold text-ink transition active:scale-[0.98]"
          >
            <CalendarCheck className="h-4 w-4 text-primary" strokeWidth={2.25} />
            매장 방문 예약
          </button>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[100px] z-50 flex justify-center px-6">
          <div className="rounded-chip bg-ink/90 px-4 py-2.5 text-center text-[12.5px] font-medium text-white shadow-card animate-fade-in text-balance">
            {toast}
          </div>
        </div>
      )}
    </>
  );
}
