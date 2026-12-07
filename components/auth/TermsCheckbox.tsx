
import type { ReactElement } from "react";

export default function TermsCheckbox(): ReactElement {
  return (
    <div>
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input
          className="mt-0.5 w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant"
          defaultChecked
          required
          type="checkbox"
        />
        <span className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
          I agree to the{" "}
          <a className="text-primary font-semibold hover:underline" href="#">
            TicketPass Terms of Service
          </a>{" "}
          and authorize instant Mobile Money verification under Bank of Ghana
          Payment Systems guidelines.
        </span>
      </label>
    </div>
  );
}
