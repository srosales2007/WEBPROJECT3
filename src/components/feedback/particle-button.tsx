"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Particle = {
  id: number;
  x: number;
  y: number;
  color: string;
};

const colors = ["#2953ff", "#ff7e3a", "#b7ff4c", "#111318"];

export function ParticleButton({
  children,
  className,
  onClick,
  ...props
}: ButtonProps) {
  const [burstKey, setBurstKey] = useState(0);

  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        id: index,
        x: Math.cos((index / 14) * Math.PI * 2) * (40 + index * 2),
        y: Math.sin((index / 14) * Math.PI * 2) * (28 + index * 2),
        color: colors[index % colors.length],
      })),
    [],
  );

  return (
    <div className="relative inline-flex">
      <Button
        className={cn("relative overflow-hidden", className)}
        onClick={(event) => {
          setBurstKey((key) => key + 1);
          onClick?.(event);
        }}
        {...props}
      >
        <CheckCircle2 className="h-4 w-4" />
        {children}
      </Button>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {particles.map((particle) => (
          <motion.span
            key={`${burstKey}-${particle.id}`}
            className="absolute h-2.5 w-2.5 rounded-full"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.2 }}
            animate={{
              x: burstKey ? particle.x : 0,
              y: burstKey ? particle.y : 0,
              opacity: burstKey ? [0, 1, 0] : 0,
              scale: burstKey ? [0.2, 1, 0.6] : 0.2,
            }}
            transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
            style={{ backgroundColor: particle.color }}
          />
        ))}
      </div>
    </div>
  );
}
