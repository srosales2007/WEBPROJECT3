"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { SourcePoint } from "@/types/workspace";

const colors = ["#2953ff", "#6d82ff", "#ff7e3a", "#9aa7c2", "#b7ff4c"];

export function SourceDonutChart({ data }: { data: SourcePoint[] }) {
  return (
    <div className="h-[260px] min-w-0 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            dataKey="value"
            innerRadius={62}
            outerRadius={88}
            paddingAngle={4}
          >
            {data.map((entry, index) => (
              <Cell fill={colors[index % colors.length]} key={entry.label} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.96)",
              borderRadius: 18,
              border: "1px solid rgba(226, 232, 240, 1)",
              boxShadow: "0 20px 60px -32px rgba(15,23,42,0.4)",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
