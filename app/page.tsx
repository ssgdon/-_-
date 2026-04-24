"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { mockProduct } from "@/data/mock-product";

export default function LandingPage() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    if (scanning) return;
    setScanning(true);
    setTimeout(() => {
      router.push(`/product/${mockProduct.id}`);
    }, 900);
  };

  return (
    <main className="relative flex min-h-screen flex-col bg-brand-cream px-6 pb-8 pt-10 animate-fade-in">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green text-brand-cream font-bold tabular">
            슭
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-brand-ink">
              슭돈 맘스 &amp; 베이비
            </span>
            <span className="text-[11px] text-brand-gray">
              Slugddon Moms &amp; Baby
            </span>
          </div>
        </div>
        <span className="rounded-full border border-brand-grayLight bg-white px-3 py-1 text-[11px] font-medium text-brand-gray">
          데모 Ver. 0.1
        </span>
      </header>

      <section className="mt-12 flex flex-col gap-3">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-orange/10 px-3 py-1 text-[12px] font-semibold text-brand-orange">
          <Sparkles className="h-3.5 w-3.5" />
          임산부·유아식 프리미엄 돈육
        </span>
        <h1 className="text-[28px] font-bold leading-[1.25] tracking-tight text-brand-ink text-balance">
          지금 당신이 구매한
          <br />이 고기의 모든 이력을
          <br />
          <span className="text-brand-green">투명하게</span> 확인하세요
        </h1>
        <p className="mt-1 text-[14px] leading-relaxed text-brand-gray text-balance">
          제품 포장지의 QR 코드를 스캔하면 사육부터 배송까지 5단계 실측 데이터를
          한 화면에서 확인할 수 있어요.
        </p>
      </section>

      <section className="relative mt-10 flex flex-1 items-center justify-center">
        <button
          type="button"
          onClick={handleScan}
          aria-label="QR 스캔 시작"
          className="group relative flex h-[280px] w-[280px] items-center justify-center rounded-[36px] border-2 border-dashed border-brand-green/30 bg-white shadow-soft transition-all active:scale-[0.98]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[34px]">
            {scanning && (
              <div className="absolute left-0 right-0 h-[3px] bg-gradient-to-b from-brand-orange/0 via-brand-orange to-brand-orange/0 shadow-[0_0_24px_rgba(232,122,71,0.7)] animate-scan-line" />
            )}
          </div>

          <div className="relative flex flex-col items-center justify-center gap-3">
            <div className="relative">
              <svg
                viewBox="0 0 120 120"
                className="h-[120px] w-[120px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M8 8H36V36H8V8Z M84 8H112V36H84V8Z M8 84H36V112H8V84Z"
                  className="text-brand-green"
                />
                <path
                  d="M48 8H56V20H48V8Z M64 24H72V36H64V24Z M80 48H92V56H80V48Z M48 48H56V64H48V48Z M64 64H72V72H64V64Z M84 76H92V84H84V76Z M48 88H56V96H48V88Z M72 96H80V104H72V96Z M96 96H104V104H96V96Z M96 52H104V60H96V52Z M60 40H68V48H60V40Z"
                  className="text-brand-green"
                  fill="currentColor"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-xl bg-brand-green px-3 py-1.5 text-[11px] font-bold text-white shadow-card">
                  SD-BD-A14
                </div>
              </div>
            </div>

            <span className="flex items-center gap-1.5 text-[14px] font-semibold text-brand-green">
              <ScanLine className="h-4 w-4" />
              {scanning ? "스캔 중..." : "QR 스캔해보기"}
            </span>
          </div>
        </button>
      </section>

      <section className="mt-8 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-white px-2 py-3 shadow-soft">
          <div className="text-[11px] text-brand-gray">사육</div>
          <div className="mt-1 text-[13px] font-bold text-brand-ink">
            무항생제
          </div>
        </div>
        <div className="rounded-2xl bg-white px-2 py-3 shadow-soft">
          <div className="text-[11px] text-brand-gray">검사</div>
          <div className="mt-1 text-[13px] font-bold text-brand-ink">83종</div>
        </div>
        <div className="rounded-2xl bg-white px-2 py-3 shadow-soft">
          <div className="text-[11px] text-brand-gray">콜드체인</div>
          <div className="mt-1 text-[13px] font-bold text-brand-ink">4.2°C</div>
        </div>
      </section>

      <footer className="mt-8 flex items-center justify-center gap-1.5 text-[11px] text-brand-gray">
        <ShieldCheck className="h-3.5 w-3.5 text-brand-green" />
        <span>백두대간 영농조합법인 × KOTITI 시험연구원 공식 데이터</span>
      </footer>
    </main>
  );
}
