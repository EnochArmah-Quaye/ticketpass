import type { InputHTMLAttributes, ReactNode } from "react";

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  /** Material Symbols icon name shown on the left. */
  icon: string;
  /** Optional element (e.g. a toggle button) rendered on the right. */
  trailing?: ReactNode;
}

export default function IconInput({
  icon,
  trailing,
  ...inputProps
}: Props) {
  const inputClass =
    trailing === undefined
      ? "w-full h-11 pl-10 pr-4 rounded-xl border border-surface-container-high bg-surface-container-lowest text-on-surface font-body-md text-sm placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary transition-all"
      : "w-full h-11 pl-10 pr-11 rounded-xl border border-surface-container-high bg-surface-container-lowest text-on-surface font-body-md text-sm placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary transition-all";

  return (
    <div className="relative">
      <span className="material-symbols-outlined absolute left-3.5 top-3 text-outline text-lg pointer-events-none">
        {icon}
      </span>
      <input className={inputClass} {...inputProps} />
      {trailing}
    </div>
  );
}