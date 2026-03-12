"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { Deal } from "@/types/workspace";

export function PipelineBarChart({ deals }: { deals: Deal[] }) {
  const grouped = Object.entries(
    deals.reduce<Record<string, number>>((accumulator, deal) => {
      accumulator[deal.stage] = (accumulator[deal.stage] || 0) + deal.value;
      return accumulator;
    }, {}),
  ).map(([stage, value]) => ({
    stage,
    value: Math.round(value / 1000),
  }));

  return (
    <div className="h-[260px] min-w-0 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={grouped}>
          <CartesianGrid stroke="rgba(148, 163, 184, 0.15)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="stage"
            tick={{ fill: "#667085", fontSize: 12, fontWeight: 600 }}
            tickLine={false}
          />
          <YAxis
            axisLine={false}
            tick={{ fill: "#667085", fontSize: 12, fontWeight: 600 }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.96)",
              borderRadius: 18,
              border: "1px solid rgba(226, 232, 240, 1)",
              boxShadow: "0 20px 60px -32px rgba(15,23,42,0.4)",
            }}
          />
          <Bar dataKey="value" fill="#2953ff" radius={[12, 12, 4, 4]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
