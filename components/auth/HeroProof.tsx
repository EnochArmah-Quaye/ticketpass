import GlassCard from "@/components/auth/GlassCard";

interface Stat {
  value: string;
  valueClass: string;
  label: string;
}

const STATS: Stat[] = [
  {
    value: "GH₵ 12.8M+",
    valueClass: "font-label-price text-xl font-bold text-white",
    label: "Safely settled via MoMo",
  },
  {
    value: "350,000+",
    valueClass: "font-label-price text-xl font-bold text-tertiary-fixed",
    label: "Zero-scalping gate passes",
  },
];

const PARTNERS: string[] = [
  "AfroFuture",
  "Tidal Rave",
  "Tech in Ghana Expo",
  "Black Star Fest",
];

export default function HeroProof() {
  return (
    <div className="relative z-10 pt-8 mt-6 border-t border-white/15 space-y-4">
      {/* Real metrics row */}
      <div className="grid grid-cols-2 gap-3">
        {STATS.map((stat) => (
          <GlassCard key={stat.label} variant="stat">
            <div className={stat.valueClass}>{stat.value}</div>
            <div className="font-body-sm text-xs text-primary-fixed-dim">
              {stat.label}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Official Partner Festivals */}
      <div>
        <div className="font-label-md text-xs uppercase tracking-wider text-primary-fixed-dim mb-2 flex items-center justify-between">
          <span>Trusted Event Partners</span>
          <span className="text-[10px] text-tertiary-fixed font-semibold">
            Bank of Ghana KYC Compliant
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {PARTNERS.map((partner) => (
            <span
              key={partner}
              className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-medium text-white border border-white/10"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
