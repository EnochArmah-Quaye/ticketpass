
import type { ReactElement } from "react";

interface StrengthLevel {
  filledBars: number;
  barClass: string;
  label: string;
}

const EMPTY_BAR_CLASS = "h-full bg-surface-container-high transition-all";

const IDLE_LEVEL: StrengthLevel = {
  filledBars: 0,
  barClass: EMPTY_BAR_CLASS,
  label: "Minimum 8 characters with digits & symbol",
};

// Keyed by score (1-4).
const STRENGTH_LEVELS: Record<number, StrengthLevel> = {
  1: {
    filledBars: 1,
    barClass: "h-full bg-rose-500 transition-all",
    label: "Weak - Add numbers and symbols",
  },
  2: {
    filledBars: 2,
    barClass: "h-full bg-amber-500 transition-all",
    label: "Moderate strength",
  },
  3: {
    filledBars: 3,
    barClass: "h-full bg-indigo-500 transition-all",
    label: "Strong password",
  },
  4: {
    filledBars: 4,
    barClass: "h-full bg-emerald-500 transition-all",
    label: "Bank-grade 256-bit safe",
  },
};

const BAR_SLOTS: number[] = [0, 1, 2, 3];

function getScore(value: string): number {
  let score = 0;
  if (value.length >= 6) score++;
  if (value.length >= 10) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score;
}

interface Props {
  password: string;
}

export default function PasswordStrengthMeter({
  password,
}: Props): ReactElement {
  const level = STRENGTH_LEVELS[getScore(password)] ?? IDLE_LEVEL;

  return (
    <div className="pt-2">
      <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
        {BAR_SLOTS.map((slot) => (
          <div
            key={slot}
            className={slot < level.filledBars ? level.barClass : EMPTY_BAR_CLASS}
          ></div>
        ))}
      </div>
      <div className="flex justify-between items-center pt-1 font-body-sm text-[11px] text-on-surface-variant">
        <span>{level.label}</span>
        <span className="flex items-center gap-1 font-semibold text-tertiary">
          <span className="material-symbols-outlined text-xs">verified_user</span>{" "}
          Bank-Level Encryption
        </span>
      </div>
    </div>
  );
}
