
import type { ReactElement, ReactNode } from "react";

export type GlassCardVariant = "active" | "muted" | "stat";

interface Props {
  variant?: GlassCardVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<GlassCardVariant, string> = {
  active:
    "p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 transition-all duration-300",
  muted:
    "p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 opacity-75 hover:opacity-100 transition-all duration-300",
  stat: "p-3 rounded-xl bg-black/20 backdrop-blur-sm border border-white/10",
};

export default function GlassCard({
  variant = "active",
  children,
}: Props): ReactElement {
  return <div className={VARIANT_CLASSES[variant]}>{children}</div>;
}
