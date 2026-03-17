import { useApp } from "@/contexts/AppContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { ConfettiAnimation } from "@/components/ConfettiAnimation";
import { Search, Globe, ClipboardList, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { activeView, setActiveView, showConfetti, setShowConfetti } = useApp();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { id: "search" as const, label: t("search"), icon: Search },
    { id: "portfolio" as const, label: t("myDomains"), icon: Globe },
    { id: "surveys" as const, label: t("surveys"), icon: ClipboardList },
    { id: "profile" as const, label: t("profile"), icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] font-['Manrope',sans-serif]">
      {/* Paper grain texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Confetti */}
      <ConfettiAnimation show={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#0D7377]/10 shadow-[0_2px_12px_rgba(13,115,119,0.04)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => setActiveView("search")}
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 bg-[#0D7377] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif]">
                  DomainCare
                </span>
                <span className="text-[10px] text-[#0D7377] block -mt-1 font-medium tracking-wide">
                  PHILIPPINES
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                    activeView === item.id
                      ? "bg-[#0D7377] text-white shadow-md shadow-[#0D7377]/20"
                      : "text-[#636E72] hover:text-[#2D3436] hover:bg-[#0D7377]/5"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </div>
                </button>
              ))}
            </nav>

            {/* Language Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLanguage(language === "en" ? "fil" : "en")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#0D7377]/20 text-sm font-medium text-[#0D7377] hover:bg-[#0D7377]/5 transition-colors"
              >
                <span className="text-base">🇵🇭</span>
                <span className="text-xs font-semibold">
                  {language === "en" ? "FIL" : "EN"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pb-24 md:pb-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#0D7377]/10 shadow-[0_-4px_24px_rgba(13,115,119,0.06)]">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={cn(
                "flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all duration-200 min-w-[64px]",
                activeView === item.id
                  ? "text-[#0D7377]"
                  : "text-[#636E72]"
              )}
            >
              <div
                className={cn(
                  "p-1.5 rounded-xl transition-all duration-200",
                  activeView === item.id
                    ? "bg-[#0D7377]/10"
                    : ""
                )}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
