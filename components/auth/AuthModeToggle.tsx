import { AuthMode } from "@/lib/auth-types";

interface Tab {
  mode: AuthMode;
  label: string;
}

const TABS: Tab[] = [
  { mode: "register", label: "Create Account" },
  { mode: "signin", label: "Sign In" },
];  

const ACTIVE_TAB_CLASS =
  "px-4 py-2 rounded-lg font-label-lg text-xs font-semibold bg-surface-container-lowest text-primary shadow-sm transition-all duration-200";
const INACTIVE_TAB_CLASS =
  "px-4 py-2 rounded-lg font-label-lg text-xs font-medium text-on-surface-variant hover:text-on-surface transition-all duration-200";

  interface Props {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
}

export default function AuthModeToggle({
  mode,
  onModeChange,
}: Props) {
  return (
    <div className="inline-flex bg-surface-container-high p-1 rounded-xl self-start sm:self-auto shadow-inner">
      {TABS.map((tab) => (
        <button
          key={tab.mode}
          className={tab.mode === mode ? ACTIVE_TAB_CLASS : INACTIVE_TAB_CLASS}
          type="button"
          onClick={() => onModeChange(tab.mode)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
