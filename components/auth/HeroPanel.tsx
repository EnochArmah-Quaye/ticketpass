
import { Role } from "@/lib/auth-types";
import HeroFeatureCard, { FeatureCard } from "@/components/auth/HeroFeatureCard";
import HeroProof from "@/components/auth/HeroProof";

const FEATURE_CARDS: FeatureCard[] = [
  {
    role: "attendee",
    icon: "qr_code_2",
    iconClass: "text-tertiary-fixed",
    title: "Attendee Perks",
    perks: [
      "Instant checkout with MTN MoMo, Telecel Cash & AT Money",
      "Dynamic offline QR passes stored securely on your phone",
      "Automated ticket recovery via SMS & WhatsApp",
    ],
  },
  {
    role: "organizer",
    icon: "analytics",
    iconClass: "text-secondary-fixed-dim",
    title: "Organizer Power",
    perks: [
      "Sub-second turnstile & gate scanning with zero lag",
      "Daily instant MoMo payouts straight to business bank/wallet",
      "Live ticket velocity heatmaps & gate fraud telemetry",
    ],
  },
];

interface Props {
  selectedRole: Role;
}

export default function HeroPanel({ selectedRole }: Props) {
  return (
    <section className="lg:col-span-5 relative flex flex-col justify-between p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#281b9e] via-[#3525cd] to-[#4f46e5] text-on-primary overflow-hidden">
      {/* Ambient Glowing Background Accents & Festival Vibe Pattern */}
      <div className="absolute -top-28 -left-28 w-96 h-96 rounded-full bg-secondary-container/25 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 -right-24 w-96 h-96 rounded-full bg-tertiary-fixed-dim/20 blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>
      {/* Subtle Festival Atmosphere Overlay Banner */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-primary/95 via-transparent to-transparent pointer-events-none"></div>

      {/* Top Brand Header & Pitch */}
      <div className="relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-primary-fixed uppercase">
          <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-ping"></span>
          National Ticketing Infrastructure
        </div>
        <div className="space-y-3">
          <h1 className="font-headline-lg text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight text-white tracking-tight">
            Access Ghana’s Premier Live Experiences.
          </h1>
          <p className="font-body-md text-sm sm:text-base text-primary-fixed/90 leading-relaxed max-w-md">
            The official, fraud-free access network for concerts, festivals, tech
            conferences, and stadiums across Greater Accra, Kumasi, and Takoradi.
          </p>
        </div>

        {/* Dynamic Role Value Highlights */}
        <div className="space-y-3 pt-2">
          {FEATURE_CARDS.map((feature) => (
            <HeroFeatureCard
              key={feature.role}
              feature={feature}
              isActive={feature.role === selectedRole}
            />
          ))}
        </div>
      </div>

      <HeroProof />
    </section>
  );
}
