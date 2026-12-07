"use client";

import { Role } from "@/lib/auth-types";
import { ChangeEvent } from "react";

interface RoleOption {
  role: Role;
  emoji: string;
  emojiBoxClass: string;
  title: string;
  description: string;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    role: "attendee",
    emoji: "🎟️",
    emojiBoxClass:
      "w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-base",
    title: "Event Attendee",
    description:
      "Buy passes via MoMo, save offline dynamic QR codes, track tickets.",
  },
  {
    role: "organizer",
    emoji: "🎪",
    emojiBoxClass:
      "w-8 h-8 rounded-lg bg-secondary-container/20 text-secondary flex items-center justify-center font-bold text-base",
    title: "Event Organizer",
    description:
      "Publish events, manage turnstiles & receive instant MoMo payouts.",
  },
];

const SELECTED_CARD_CLASS =
  "relative flex flex-col p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer transition-all duration-200 shadow-sm";
const UNSELECTED_CARD_CLASS =
  "relative flex flex-col p-4 rounded-xl border-2 border-surface-container bg-surface-container-low cursor-pointer transition-all duration-200 hover:border-surface-variant";
const SELECTED_BADGE_CLASS = "material-symbols-outlined text-primary text-xl";
const UNSELECTED_BADGE_CLASS =
  "material-symbols-outlined text-outline-variant text-xl";

interface Props {
  selectedRole: Role;
  onRoleChange: (role: Role) => void;
}

export default function RoleSelector({
  selectedRole,
  onRoleChange,
}: Props) {
  const handleChange =
    (role: Role) =>
    (event: ChangeEvent<HTMLInputElement>): void => {
      if (event.target.checked) onRoleChange(role);
    };

  return (
    <div className="space-y-2">
      <label className="block font-label-md text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
        Select Your Profile Type
      </label>
      <div
        aria-label="Account Role"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        role="radiogroup"
      >
        {ROLE_OPTIONS.map((option) => {
          const isSelected = option.role === selectedRole;
          return (
            <label
              key={option.role}
              className={isSelected ? SELECTED_CARD_CLASS : UNSELECTED_CARD_CLASS}
            >
              <input
                className="sr-only"
                name="account_role"
                type="radio"
                value={option.role}
                checked={isSelected}
                onChange={handleChange(option.role)}
              />
              <div className="flex items-center justify-between mb-2">
                <div className={option.emojiBoxClass}>{option.emoji}</div>
                <span
                  className={isSelected ? SELECTED_BADGE_CLASS : UNSELECTED_BADGE_CLASS}
                  style={isSelected ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {isSelected ? "check_circle" : "radio_button_unchecked"}
                </span>
              </div>
              <span className="font-title text-sm font-bold text-on-surface">
                {option.title}
              </span>
              <span className="font-body-sm text-xs text-on-surface-variant mt-1 leading-snug">
                {option.description}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}