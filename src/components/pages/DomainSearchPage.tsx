import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Shield,
  Users,
  ClipboardList,
  ArrowRight,
  Check,
  X,
  Sparkles,
  Heart,
  Stethoscope,
  Globe,
} from "lucide-react";

interface SearchResult {
  name: string;
  extension: string;
  available: boolean;
  price: number;
  popular?: boolean;
}

export function DomainSearchPage() {
  const { t } = useLanguage();
  const { setActiveView, domains, setDomains, setShowConfetti, setActiveDomain } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<SearchResult | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchResults([]);

    setTimeout(() => {
      const query = searchQuery.toLowerCase().replace(/[^a-z0-9-]/g, "");
      const results: SearchResult[] = [
        { name: query, extension: ".health", available: true, price: 2499, popular: true },
        { name: query, extension: ".care", available: true, price: 1899 },
        { name: query, extension: ".clinic", available: Math.random() > 0.3, price: 1499 },
        { name: query, extension: ".med.ph", available: Math.random() > 0.5, price: 999 },
        { name: `${query}-ph`, extension: ".health", available: true, price: 2499 },
      ];
      setSearchResults(results);
      setIsSearching(false);
    }, 1200);
  };

  const handleRegister = (result: SearchResult) => {
    setSelectedDomain(result);
    setShowPayment(true);
  };

  const handlePayment = () => {
    if (!selectedDomain || !paymentMethod) return;

    setTimeout(() => {
      const newDomain = {
        id: `d${Date.now()}`,
        name: selectedDomain.name,
        extension: selectedDomain.extension,
        registeredDate: new Date().toISOString().split("T")[0],
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        beneficiary: null,
        verified: false,
        status: "active" as const,
      };

      setDomains((prev) => [...prev, newDomain]);
      setShowPayment(false);
      setRegistrationSuccess(true);
      setShowConfetti(true);
      setActiveDomain(newDomain);

      setTimeout(() => setRegistrationSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D7377]/5 via-transparent to-[#FF6B6B]/5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#0D7377]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#FF6B6B]/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-16 sm:pb-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-6 bg-[#0D7377]/10 text-[#0D7377] border-[#0D7377]/20 hover:bg-[#0D7377]/15 px-4 py-1.5 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              {t("joinCommunity")}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#2D3436] mb-6 font-['Fraunces',serif] leading-tight tracking-tight">
              {t("heroTitle")}
            </h1>

            <p className="text-lg sm:text-xl text-[#636E72] mb-10 leading-relaxed max-w-2xl mx-auto">
              {t("heroSubtitle")}
            </p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-2xl mx-auto"
            >
              <div className="flex gap-2 p-2 bg-white rounded-2xl shadow-[0_8px_32px_rgba(13,115,119,0.12)] border border-[#0D7377]/10">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#636E72]" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder={t("searchPlaceholder")}
                    className="pl-12 h-12 sm:h-14 border-0 bg-transparent text-base focus-visible:ring-0 font-['JetBrains_Mono',monospace] placeholder:font-['Manrope',sans-serif]"
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  disabled={isSearching || !searchQuery.trim()}
                  className="h-12 sm:h-14 px-6 sm:px-8 bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl font-semibold text-base shadow-md shadow-[#0D7377]/20 transition-all hover:shadow-lg active:scale-[0.98]"
                >
                  {isSearching ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    t("searchButton")
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-center gap-3 mt-4 text-sm text-[#636E72]">
                <span className="font-['JetBrains_Mono',monospace] text-xs bg-[#0D7377]/5 px-2 py-0.5 rounded">.health</span>
                <span className="font-['JetBrains_Mono',monospace] text-xs bg-[#0D7377]/5 px-2 py-0.5 rounded">.care</span>
                <span className="font-['JetBrains_Mono',monospace] text-xs bg-[#0D7377]/5 px-2 py-0.5 rounded">.clinic</span>
                <span className="font-['JetBrains_Mono',monospace] text-xs bg-[#0D7377]/5 px-2 py-0.5 rounded">.med.ph</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Search Results */}
      <AnimatePresence>
        {searchResults.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-16"
          >
            <div className="max-w-2xl mx-auto space-y-3">
              {searchResults.map((result, index) => (
                <motion.div
                  key={`${result.name}${result.extension}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className={`flex items-center justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
                    result.available
                      ? "bg-white border-[#0D7377]/10 hover:shadow-[0_8px_24px_rgba(13,115,119,0.08)] hover:border-[#0D7377]/20"
                      : "bg-gray-50/50 border-gray-200/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        result.available
                          ? "bg-[#0D7377]/10 text-[#0D7377]"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {result.available ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <X className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-['JetBrains_Mono',monospace] font-medium text-[#2D3436]">
                          {result.name}
                          <span className="text-[#0D7377]">{result.extension}</span>
                        </span>
                        {result.popular && result.available && (
                          <Badge className="bg-[#FF6B6B]/10 text-[#FF6B6B] border-[#FF6B6B]/20 text-[10px] px-1.5 py-0">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          result.available ? "text-green-600" : "text-gray-400"
                        }`}
                      >
                        {result.available ? t("available") : t("unavailable")}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {result.available && (
                      <>
                        <div className="text-right hidden sm:block">
                          <span className="text-lg font-bold text-[#2D3436]">
                            ₱{result.price.toLocaleString()}
                          </span>
                          <span className="text-xs text-[#636E72]">{t("perYear")}</span>
                        </div>
                        <Button
                          onClick={() => handleRegister(result)}
                          className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl shadow-md shadow-[#0D7377]/20 active:scale-[0.98] transition-all"
                        >
                          {t("register")}
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Registration Success */}
      <AnimatePresence>
        {registrationSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: 30 }}
              animate={{ y: 0 }}
              className="bg-white rounded-3xl p-8 sm:p-12 max-w-md w-full text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-[#0D7377]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-[#0D7377]" />
              </div>
              <h2 className="text-2xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-3">
                {t("domainRegistered")}
              </h2>
              <p className="text-[#636E72] mb-8">
                {selectedDomain && (
                  <span className="font-['JetBrains_Mono',monospace] text-[#0D7377] font-medium">
                    {selectedDomain.name}{selectedDomain.extension}
                  </span>
                )}
              </p>
              <div className="flex flex-col gap-3">
                <Button
                  onClick={() => {
                    setRegistrationSuccess(false);
                    setActiveView("beneficiary");
                  }}
                  className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl h-12 shadow-md"
                >
                  {t("addBeneficiary")}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setRegistrationSuccess(false);
                    setActiveView("portfolio");
                  }}
                  className="text-[#636E72] hover:text-[#2D3436] rounded-xl h-12"
                >
                  {t("myDomains")}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPayment && selectedDomain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="bg-white rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
                {t("selectPayment")}
              </h3>
              <p className="text-sm text-[#636E72] mb-6">
                <span className="font-['JetBrains_Mono',monospace] text-[#0D7377]">
                  {selectedDomain.name}{selectedDomain.extension}
                </span>
                {" — "}₱{selectedDomain.price.toLocaleString()}{t("perYear")}
              </p>

              <div className="space-y-3 mb-6">
                {[
                  { id: "gcash", label: "GCash", icon: "💚", desc: "Pay via GCash wallet" },
                  { id: "paymaya", label: "PayMaya", icon: "💙", desc: "Pay via PayMaya" },
                  { id: "card", label: "Credit/Debit Card", icon: "💳", desc: "Visa, Mastercard" },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                      paymentMethod === method.id
                        ? "border-[#0D7377] bg-[#0D7377]/5"
                        : "border-gray-100 hover:border-[#0D7377]/30"
                    }`}
                  >
                    <span className="text-2xl">{method.icon}</span>
                    <div className="text-left">
                      <div className="font-semibold text-[#2D3436]">{method.label}</div>
                      <div className="text-xs text-[#636E72]">{method.desc}</div>
                    </div>
                    {paymentMethod === method.id && (
                      <Check className="w-5 h-5 text-[#0D7377] ml-auto" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowPayment(false);
                    setPaymentMethod(null);
                  }}
                  className="flex-1 rounded-xl h-12 border-gray-200"
                >
                  {t("cancel")}
                </Button>
                <Button
                  onClick={handlePayment}
                  disabled={!paymentMethod}
                  className="flex-1 bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl h-12 shadow-md disabled:opacity-50"
                >
                  {t("processPayment")}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feature Cards */}
      {searchResults.length === 0 && !isSearching && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Beneficiary Protection",
                titleFil: "Proteksyon ng Beneficiary",
                desc: "Ensure domain continuity by assigning beneficiaries for seamless ownership transfer.",
                descFil: "Siguruhin ang continuity ng domain sa pamamagitan ng pagtatalaga ng beneficiary.",
                color: "#0D7377",
              },
              {
                icon: ClipboardList,
                title: "Healthcare Surveys",
                titleFil: "Healthcare Surveys",
                desc: "Participate in surveys that shape Philippine healthcare policy. Earn rewards while making an impact.",
                descFil: "Sumali sa mga survey na nakakatulong sa Philippine healthcare. Kumita habang nakakatulong.",
                color: "#FF6B6B",
              },
              {
                icon: Users,
                title: "PRC Verified",
                titleFil: "PRC Verified",
                desc: "Get your verification badge with PRC license integration for trusted healthcare identity.",
                descFil: "Kumuha ng verification badge gamit ang PRC license para sa trusted healthcare identity.",
                color: "#0D7377",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * (index + 1) }}
                className="group bg-white rounded-2xl p-8 border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.04)] hover:shadow-[0_12px_32px_rgba(13,115,119,0.08)] hover:border-[#0D7377]/10 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${feature.color}10` }}
                >
                  <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold text-[#2D3436] mb-2 font-['Fraunces',serif]">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#636E72] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-20 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: "5,200+", label: "Healthcare Professionals", icon: Stethoscope },
                { value: "12,000+", label: "Domains Registered", icon: Globe },
                { value: "98%", label: "Uptime Guarantee", icon: Shield },
                { value: "350+", label: "Surveys Completed", icon: Heart },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0D7377]/5 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-5 h-5 text-[#0D7377]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#2D3436] font-['Fraunces',serif]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#636E72] mt-1 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
