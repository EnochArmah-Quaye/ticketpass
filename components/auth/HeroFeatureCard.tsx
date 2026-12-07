import { Role } from "@/lib/auth-types";
import GlassCard from "@/components/auth/GlassCard";

export interface FeatureCard {
  role: Role;
  icon: string;
  iconClass: string;
  title: string;
  perks: string[];
}

interface Props {
  feature: FeatureCard;
  isActive: boolean;
}

export default function HeroFeatureCard({
  feature,
  isActive,
}: Props) {
  return (
    <GlassCard variant={isActive ? "active" : "muted"}>
      <div className="flex items-center gap-2.5 mb-1.5">
        <span className={`material-symbols-outlined ${feature.iconClass} text-xl`}>
          {feature.icon}
        </span>
        <span className="font-title text-sm sm:text-base font-semibold text-white">
          {feature.title}
        </span>
      </div>
      <ul className="text-xs sm:text-sm text-primary-fixed/90 space-y-1.5 pl-7 list-disc">
        {feature.perks.map((perk) => (
          <li key={perk}>{perk}</li>
        ))}
      </ul>
    </GlassCard>
  );
}