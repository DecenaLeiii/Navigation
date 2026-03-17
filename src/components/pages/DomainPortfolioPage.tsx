import { useLanguage } from "@/contexts/LanguageContext";
import { useApp, Domain } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  Globe,
  Shield,
  Calendar,
  User,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MoreHorizontal,
} from "lucide-react";

export function DomainPortfolioPage() {
  const { t } = useLanguage();
  const { domains, setActiveView, setActiveDomain } = useApp();

  const getStatusConfig = (status: Domain["status"]) => {
    switch (status) {
      case "active":
        return {
          label: t("active"),
          color: "bg-green-50 text-green-700 border-green-200",
          icon: CheckCircle2,
        };
      case "expiring":
        return {
          label: "Expiring Soon",
          color: "bg-amber-50 text-amber-700 border-amber-200",
          icon: AlertTriangle,
        };
      case "expired":
        return {
          label: "Expired",
          color: "bg-red-50 text-red-700 border-red-200",
          icon: Clock,
        };
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const diff = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
          {t("domainPortfolio")}
        </h1>
        <p className="text-[#636E72]">
          Manage your healthcare domains, beneficiaries, and renewals.
        </p>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-3 gap-4 mb-10"
      >
        {[
          {
            label: "Total Domains",
            value: domains.length,
            icon: Globe,
            color: "#0D7377",
          },
          {
            label: "With Beneficiary",
            value: domains.filter((d) => d.beneficiary).length,
            icon: Shield,
            color: "#0D7377",
          },
          {
            label: "Expiring Soon",
            value: domains.filter((d) => d.status === "expiring").length,
            icon: AlertTriangle,
            color: "#FF6B6B",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-5 border border-[#0D7377]/5 shadow-[0_4px_16px_rgba(13,115,119,0.04)]"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: `${stat.color}10` }}
            >
              <stat.icon className="w-4.5 h-4.5" style={{ color: stat.color }} />
            </div>
            <div className="text-2xl font-bold text-[#2D3436] font-['Fraunces',serif]">
              {stat.value}
            </div>
            <div className="text-xs text-[#636E72] font-medium">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Domain Cards */}
      <div className="space-y-4">
        {domains.map((domain, index) => {
          const statusConfig = getStatusConfig(domain.status);
          const daysLeft = getDaysUntilExpiry(domain.expiryDate);
          const StatusIcon = statusConfig.icon;

          return (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-2xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.04)] hover:shadow-[0_12px_32px_rgba(13,115,119,0.08)] transition-all duration-300 overflow-hidden"
            >
              <div className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Domain Info */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#0D7377]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Globe className="w-6 h-6 text-[#0D7377]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-['JetBrains_Mono',monospace] font-semibold text-[#2D3436] text-lg">
                          {domain.name}
                          <span className="text-[#0D7377]">{domain.extension}</span>
                        </h3>
                        {domain.verified && (
                          <Badge className="bg-[#0D7377]/10 text-[#0D7377] border-[#0D7377]/20 text-[10px]">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            {t("verified")}
                          </Badge>
                        )}
                        <Badge className={`${statusConfig.color} text-[10px]`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig.label}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 mt-2 text-sm text-[#636E72]">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>
                            {t("renewalDate")}:{" "}
                            {new Date(domain.expiryDate).toLocaleDateString("en-PH", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        {daysLeft <= 60 && daysLeft > 0 && (
                          <span className="text-amber-600 font-medium text-xs">
                            {daysLeft} days left
                          </span>
                        )}
                      </div>

                      {/* Beneficiary Status */}
                      <div className="mt-3">
                        {domain.beneficiary ? (
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0D7377]/5 rounded-xl w-fit">
                            <User className="w-3.5 h-3.5 text-[#0D7377]" />
                            <span className="text-xs font-medium text-[#0D7377]">
                              {t("beneficiaryStatus")}: {domain.beneficiary.name} ({domain.beneficiary.relationship})
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-xl w-fit">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            <span className="text-xs font-medium text-amber-600">
                              {t("notAssigned")} — {t("addBeneficiary")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                    {!domain.beneficiary && (
                      <Button
                        onClick={() => {
                          setActiveDomain(domain);
                          setActiveView("beneficiary");
                        }}
                        className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl shadow-md shadow-[#0D7377]/20 text-sm active:scale-[0.98] transition-all"
                      >
                        {t("addBeneficiary")}
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    )}
                    {domain.status === "expiring" && (
                      <Button
                        variant="outline"
                        className="border-amber-300 text-amber-700 hover:bg-amber-50 rounded-xl text-sm"
                      >
                        {t("renew")}
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-[#636E72] hover:text-[#2D3436] rounded-xl"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {domains.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-16 h-16 bg-[#0D7377]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-[#0D7377]" />
          </div>
          <h3 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
            No domains yet
          </h3>
          <p className="text-[#636E72] mb-6">Start by searching for your healthcare domain.</p>
          <Button
            onClick={() => setActiveView("search")}
            className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl shadow-md"
          >
            {t("search")}
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
