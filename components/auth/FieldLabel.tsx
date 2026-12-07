import { ReactNode } from "react";

interface Props {
  htmlFor: string;
  /** Adds the bottom margin used when the label sits directly above an input. */
  spaced?: boolean;
  children: ReactNode;
}

export default function FieldLabel({
  htmlFor,
  spaced = false,
  children,
}: Props) {
  return (
    <label
      className={
        spaced
          ? "block font-label-md text-xs font-semibold text-on-surface mb-1.5"
          : "block font-label-md text-xs font-semibold text-on-surface"
      }
      htmlFor={htmlFor}
    >
      {children}
    </label>
  );
}