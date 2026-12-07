
export default function AuthHeader() {
    return (
        <header className="w-full bg-surface-container-lowest/80 backdrop-blur-md border-b border-surface-container-high px-4 sm:px-8 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Back Link & Logo */}
        <a
          className="inline-flex items-center gap-3 text-on-surface hover:text-primary transition-colors group"
          href="#"
        >
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-md group-hover:scale-105 transition-transform">
            <span
              className="material-symbols-outlined text-xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              confirmation_number
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline-md font-bold text-lg leading-tight tracking-tight text-on-surface">
              TicketPass <span className="text-primary">GH</span>
            </span>
            <span className="font-label-md text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">arrow_back</span>{" "}
              Return to Live Events
            </span>
          </div>
        </a>

        {/* Status & Location Pills */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>MoMo Gateways 100% Operational</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-semibold">
            <span>🇬🇭 Accra, Ghana</span>
            <span className="material-symbols-outlined text-sm text-outline">
              expand_more
            </span>
          </div>
        </div>
      </div>
    </header>
    );
}