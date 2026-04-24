"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Clock3, MapPin, Thermometer, Truck } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { formatShortDateTime } from "@/lib/format";
import type { MockProduct } from "@/data/mock-product";

type Props = {
  coldChain: MockProduct["coldChain"];
};

export default function ColdChainChart({ coldChain }: Props) {
  const chartData = coldChain.tempReadings.map((r) => ({
    time: formatShortDateTime(r.time),
    temp: r.temp,
    location: r.location,
  }));

  const journeySteps = [
    { label: "백두대간 가공장", sub: "강원 원주", time: "04.22 14:00", temp: 3.8 },
    { label: "물류 허브", sub: "경기 이천", time: "04.22 20:00", temp: 4.1 },
    { label: "배송 허브", sub: "서울 서대문", time: "04.23 06:00", temp: 4.5 },
    { label: "고객 수령", sub: "배송 완료", time: "04.23 11:30", temp: 4.2 },
  ];

  return (
    <section className="px-5 py-8">
      <SectionTitle
        eyebrow="STEP 4 · 유통"
        icon={<Thermometer className="h-3.5 w-3.5" strokeWidth={2.25} />}
        title="신선하게 전달된 여정"
        subtitle="전체 이동 구간에서 5°C 기준선을 단 한 번도 넘지 않았어요."
      />

      <div className="grid grid-cols-3 gap-2">
        <KpiCard
          icon={<Thermometer className="h-4 w-4" strokeWidth={2.25} />}
          label="평균 온도"
          value={`${coldChain.averageTemp}°C`}
          accent
        />
        <KpiCard
          icon={<Clock3 className="h-4 w-4" strokeWidth={2.25} />}
          label="총 이동"
          value={`${coldChain.totalHours}시간`}
        />
        <KpiCard
          icon={<Truck className="h-4 w-4" strokeWidth={2.25} />}
          label="기준선 위반"
          value="0회"
        />
      </div>

      <div className="mt-4 overflow-hidden rounded-card border border-line bg-white p-4">
        <div className="flex items-center justify-between pb-2">
          <span className="text-[12.5px] font-bold text-ink">
            운송 온도 이력
          </span>
          <span className="flex items-center gap-1 text-[10.5px] text-muted">
            <span className="inline-block h-[2px] w-4 border-t-2 border-dashed border-warning" />
            기준 5.0°C
          </span>
        </div>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 6, right: 6, left: -18, bottom: 0 }}
            >
              <defs>
                <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="2 4"
                stroke="#E4E4E7"
                vertical={false}
              />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "#71717A" }}
                tickLine={false}
                axisLine={{ stroke: "#E4E4E7" }}
                interval={1}
              />
              <YAxis
                domain={[0, 10]}
                ticks={[0, 2.5, 5, 7.5, 10]}
                tick={{ fontSize: 10, fill: "#71717A" }}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <ReferenceLine
                y={5}
                stroke="#FACC15"
                strokeDasharray="4 4"
                strokeWidth={1.75}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E4E4E7",
                  fontSize: 11,
                  boxShadow: "0 4px 16px rgba(24,24,27,0.06)",
                }}
                labelStyle={{ fontWeight: 600, color: "#18181B" }}
                formatter={(value: number, _n, entry) => [
                  `${value}°C`,
                  entry?.payload?.location ?? "온도",
                ]}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#7C3AED"
                strokeWidth={2.5}
                fill="url(#tempFill)"
                dot={{
                  r: 3,
                  fill: "#7C3AED",
                  stroke: "#FFFFFF",
                  strokeWidth: 1.5,
                }}
                activeDot={{ r: 5, fill: "#6D28D9" }}
                isAnimationActive
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="mb-2 text-[13px] font-bold text-ink">이동 여정</h3>
        <ol className="flex flex-col gap-2">
          {journeySteps.map((step, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-card border border-line bg-white px-3.5 py-3"
            >
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <MapPin className="h-4 w-4" strokeWidth={2.25} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-ink">
                    {step.label}
                  </span>
                  <span className="tabular text-[10.5px] font-medium text-muted">
                    {step.time}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="text-[11.5px] text-muted">{step.sub}</span>
                  <span className="tabular text-[11px] font-bold text-primary">
                    {step.temp}°C
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function KpiCard({
  icon,
  label,
  value,
  accent = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-card p-3 ${
        accent
          ? "bg-primary text-white"
          : "border border-line bg-white"
      }`}
    >
      <div
        className={`flex items-center gap-1 text-[10.5px] font-medium ${
          accent ? "text-white/80" : "text-muted"
        }`}
      >
        {icon}
        {label}
      </div>
      <div
        className={`tabular mt-1 text-[17px] font-bold tracking-tight ${
          accent ? "text-white" : "text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
