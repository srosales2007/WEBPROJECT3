"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { PerformancePoint } from "@/types/workspace";

export function PerformanceChart({
  data,
  dataKey = "revenue",
}: {
  data: PerformancePoint[];
  dataKey?: "pipeline" | "revenue" | "automations" | "conversions" | "response";
}) {
  return (
    <div className="h-[280px] min-w-0 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="brandGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2953ff" stopOpacity={0.42} />
              <stop offset="100%" stopColor="#2953ff" stopOpacity={0.04} />
            </linearGradient>
            <linearGradient id="accentGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ff7e3a" stopOpacity={0.36} />
              <stop offset="100%" stopColor="#ff7e3a" stopOpacity={0.06} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148, 163, 184, 0.15)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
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
          <Area
            dataKey={dataKey}
            fill={dataKey === "conversions" ? "url(#accentGradient)" : "url(#brandGradient)"}
            stroke={dataKey === "conversions" ? "#ff7e3a" : "#2953ff"}
            strokeWidth={3}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
