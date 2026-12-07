import { ChangeEvent, ReactElement, useState } from "react";
import FieldLabel from "@/components/auth/FieldLabel";

interface Carrier {
  name: string;
  prefixes: string[];
  badgeClass: string;
}

const CARRIERS: Carrier[] = [
  {
    name: "MTN MoMo",
    prefixes: ["24", "54", "55", "59", "024", "054", "055", "059"],
    badgeClass: "bg-amber-100 text-amber-900 border border-amber-300 font-bold",
  },
  {
    name: "Telecel Cash",
    prefixes: ["20", "50", "020", "050"],
    badgeClass: "bg-rose-100 text-rose-900 border border-rose-300 font-bold",
  },
  {
    name: "AT Money",
    prefixes: ["27", "57", "26", "027", "057", "026"],
    badgeClass: "bg-blue-100 text-blue-900 border border-blue-300 font-bold",
  },
];

const TAG_BASE_CLASS =
  "font-label-md text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1.5 transition-all";
const TAG_IDLE_CLASS =
  "font-label-md text-[11px] px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant flex items-center gap-1.5 transition-all";

// Pure lookup (not a hook): the carrier is derived from the phone state below.
function detectCarrier(raw: string): Carrier | null {
  const digits = raw.replace(/\D/g, "");
  return (
    CARRIERS.find((carrier) =>
      carrier.prefixes.some((prefix) => digits.startsWith(prefix)),
    ) ?? null
  );
}

export default function PhoneField(): ReactElement {
  const [phone, setPhone] = useState<string>("");
  const carrier = detectCarrier(phone);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPhone(event.target.value);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <FieldLabel htmlFor="phone_number">Ghana Mobile Number</FieldLabel>
        {/* Dynamic Carrier Detection Chip */}
        {carrier ? (
          <span className={`${TAG_BASE_CLASS} ${carrier.badgeClass}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>{" "}
            {carrier.name} Detected
          </span>
        ) : (
          <span className={TAG_IDLE_CLASS}>
            <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>{" "}
            Auto-Detecting Carrier
          </span>
        )}
      </div>
      <div className="flex rounded-xl border border-surface-container-high overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <span className="inline-flex items-center px-3.5 bg-surface-container text-on-surface font-label-md text-xs font-semibold select-none border-r border-surface-container-high">
          🇬🇭 +233
        </span>
        <input
          className="w-full h-11 px-3 bg-surface-container-lowest text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none"
          id="phone_number"
          maxLength={11}
          placeholder="024 123 4567"
          required
          type="tel"
          value={phone}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
