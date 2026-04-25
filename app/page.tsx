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
    <main className="relative flex min-h-screen flex-col bg-white px-5 pb-8 pt-6 animate-fade-in">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="tabular flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-[15px] font-bold text-white shadow-soft">
            슭
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-ink">
              슭돈 맘스 &amp; 베이비
            </span>
            <span className="text-[11px] text-muted">
              Slugddon Moms &amp; Baby
            </span>
          </div>
        </div>
        <span className="rounded-chip border border-line bg-white px-3 py-1 text-[11px] font-medium text-muted">
          데모 Ver. 0.1
        </span>
      </header>

      <section className="mt-10 flex flex-col gap-3">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-chip bg-primary-light px-3 py-1.5 text-[12px] font-semibold text-primary-dark">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.25} />
          임산부·유아식 프리미엄 돈육
        </span>
        <h1 className="text-[30px] font-bold leading-[1.2] tracking-tight text-ink text-balance">
          임신 중에도
          <br />
          <span className="text-primary">안심하고</span> 드실 수 있게
        </h1>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted text-balance">
          사육부터 식탁까지, 이 한 팩이 어떻게 자라왔는지
          <br />
          5단계로 함께 따라가봐요.
        </p>
      </section>

      <section className="relative mt-8 flex flex-1 items-center justify-center">
        <button
          type="button"
          onClick={handleScan}
          aria-label="QR 스캔으로 이력 확인 시작"
          className="group relative flex h-[280px] w-[280px] items-center justify-center rounded-3xl border-2 border-dashed border-primary/30 bg-white shadow-soft transition-all active:scale-[0.98]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[22px]">
            {scanning && (
              <div className="animate-scan-line absolute left-0 right-0 h-[3px] bg-gradient-to-b from-primary/0 via-primary to-primary/0 shadow-[0_0_24px_rgba(124,58,237,0.7)]" />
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
                  className="text-primary"
                />
                <path
                  d="M48 8H56V20H48V8Z M64 24H72V36H64V24Z M80 48H92V56H80V48Z M48 48H56V64H48V48Z M64 64H72V72H64V64Z M84 76H92V84H84V76Z M48 88H56V96H48V88Z M72 96H80V104H72V96Z M96 96H104V104H96V96Z M96 52H104V60H96V52Z M60 40H68V48H60V40Z"
                  className="text-primary"
                  fill="currentColor"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-btn bg-primary px-3 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-card">
                  SD-BD-A14
                </div>
              </div>
            </div>

            <span className="flex items-center gap-1.5 text-[15px] font-bold text-primary">
              <ScanLine className="h-4 w-4" strokeWidth={2.25} />
              {scanning ? "스캔 중이에요" : "QR로 이력 확인하기"}
            </span>
          </div>
        </button>
      </section>

      <section className="mt-8 grid grid-cols-3 gap-2 text-center">
        <StatTile label="사육" value="무항생제" />
        <StatTile label="검사" value="83종" />
        <StatTile label="콜드체인" value="평균 4.2°C" />
      </section>

      <footer className="mt-8 flex items-center justify-center gap-1.5 text-[12px] text-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" strokeWidth={2.25} />
        <span>백두대간 영농조합법인 × KOTITI 시험연구원 공식 데이터</span>
      </footer>
    </main>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card border border-line bg-white px-2 py-3.5">
      <div className="text-[12px] font-medium text-muted">{label}</div>
      <div className="tabular mt-1 text-[14px] font-bold text-ink">{value}</div>
    </div>
  );
}
