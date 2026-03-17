import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApp, Beneficiary } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Upload,
  User,
  Mail,
  Phone,
  Heart,
  FileText,
  Check,
  Shield,
} from "lucide-react";

export function BeneficiaryPage() {
  const { t } = useLanguage();
  const {
    activeDomain,
    domains,
    setDomains,
    setActiveView,
    setShowConfetti,
  } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    relationship: "",
    email: "",
    phone: "",
  });
  const [documentsUploaded, setDocumentsUploaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedDomainId, setSelectedDomainId] = useState(
    activeDomain?.id || ""
  );

  const domainsWithoutBeneficiary = domains.filter((d) => !d.beneficiary);
  const targetDomain =
    domains.find((d) => d.id === selectedDomainId) || activeDomain;

  const handleSubmit = () => {
    if (
      !formData.name ||
      !formData.relationship ||
      !formData.email ||
      !selectedDomainId
    )
      return;

    setIsSubmitting(true);

    setTimeout(() => {
      const beneficiary: Beneficiary = {
        id: `b${Date.now()}`,
        name: formData.name,
        relationship: formData.relationship,
        email: formData.email,
        phone: formData.phone,
        documentsUploaded,
        assignedDate: new Date().toISOString().split("T")[0],
      };

      setDomains((prev) =>
        prev.map((d) =>
          d.id === selectedDomainId ? { ...d, beneficiary } : d
        )
      );

      setIsSubmitting(false);
      setShowSuccess(true);
      setShowConfetti(true);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-8"
      >
        <Button
          variant="ghost"
          onClick={() => setActiveView("portfolio")}
          className="text-[#636E72] hover:text-[#2D3436] rounded-xl -ml-2"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("back")}
        </Button>
      </motion.div>

      <AnimatePresence mode="wait">
        {showSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-md mx-auto text-center py-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", tension: 300, friction: 20, delay: 0.2 }}
              className="w-20 h-20 bg-[#0D7377]/10 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Check className="w-10 h-10 text-[#0D7377]" />
            </motion.div>
            <h2 className="text-2xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-3">
              {t("beneficiaryAssigned")}
            </h2>
            <p className="text-[#636E72] mb-2">
              <span className="font-semibold text-[#2D3436]">{formData.name}</span>{" "}
              has been assigned as beneficiary for
            </p>
            {targetDomain && (
              <p className="font-['JetBrains_Mono',monospace] text-[#0D7377] font-medium mb-8">
                {targetDomain.name}{targetDomain.extension}
              </p>
            )}
            <p className="text-sm text-[#636E72] mb-8">
              A notification email has been sent to {formData.email}
            </p>
            <Button
              onClick={() => setActiveView("portfolio")}
              className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl h-12 px-8 shadow-md"
            >
              {t("myDomains")}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
                {t("addBeneficiary")}
              </h1>
              <p className="text-[#636E72]">
                Protect your domain with a designated beneficiary for seamless
                ownership transfer.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] p-6 sm:p-8">
              {/* Domain Selection */}
              <div className="mb-8">
                <Label className="text-sm font-semibold text-[#2D3436] mb-2 block">
                  Select Domain
                </Label>
                <Select
                  value={selectedDomainId}
                  onValueChange={setSelectedDomainId}
                >
                  <SelectTrigger className="h-12 rounded-xl border-gray-200 font-['JetBrains_Mono',monospace]">
                    <SelectValue placeholder="Choose a domain" />
                  </SelectTrigger>
                  <SelectContent>
                    {domainsWithoutBeneficiary.map((d) => (
                      <SelectItem
                        key={d.id}
                        value={d.id}
                        className="font-['JetBrains_Mono',monospace]"
                      >
                        {d.name}{d.extension}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {domainsWithoutBeneficiary.length === 0 && (
                  <p className="text-sm text-amber-600 mt-2">
                    All your domains already have beneficiaries assigned.
                  </p>
                )}
              </div>

              {/* Beneficiary Form */}
              <div className="space-y-5">
                <div>
                  <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#0D7377]" />
                    {t("beneficiaryName")}
                  </Label>
                  <Input
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g., Maria Santos"
                    className="h-12 rounded-xl border-gray-200 focus-visible:ring-[#0D7377]"
                  />
                </div>

                <div>
                  <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#FF6B6B]" />
                    {t("relationship")}
                  </Label>
                  <Select
                    value={formData.relationship}
                    onValueChange={(val) =>
                      setFormData((prev) => ({ ...prev, relationship: val }))
                    }
                  >
                    <SelectTrigger className="h-12 rounded-xl border-gray-200">
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "Spouse",
                        "Child",
                        "Parent",
                        "Sibling",
                        "Business Partner",
                        "Colleague",
                        "Other",
                      ].map((rel) => (
                        <SelectItem key={rel} value={rel}>
                          {rel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#0D7377]" />
                      {t("contactEmail")}
                    </Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="maria@example.com"
                      className="h-12 rounded-xl border-gray-200 focus-visible:ring-[#0D7377]"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#0D7377]" />
                      {t("contactPhone")}
                    </Label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="+63 912 345 6789"
                      className="h-12 rounded-xl border-gray-200 focus-visible:ring-[#0D7377]"
                    />
                  </div>
                </div>

                {/* Document Upload */}
                <div>
                  <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#0D7377]" />
                    {t("uploadDocuments")}
                  </Label>
                  <button
                    onClick={() => setDocumentsUploaded(true)}
                    className={`w-full h-32 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 transition-all ${
                      documentsUploaded
                        ? "border-[#0D7377] bg-[#0D7377]/5"
                        : "border-gray-200 hover:border-[#0D7377]/40 hover:bg-[#0D7377]/5"
                    }`}
                  >
                    {documentsUploaded ? (
                      <>
                        <Check className="w-8 h-8 text-[#0D7377]" />
                        <span className="text-sm font-medium text-[#0D7377]">
                          Documents uploaded
                        </span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-[#636E72]" />
                        <span className="text-sm text-[#636E72]">
                          Click to upload legal documents
                        </span>
                        <span className="text-xs text-[#636E72]/60">
                          PDF, JPG, PNG (max 10MB)
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Security Note */}
                <div className="flex items-start gap-3 p-4 bg-[#0D7377]/5 rounded-2xl">
                  <Shield className="w-5 h-5 text-[#0D7377] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#2D3436]">
                      Secure & Encrypted
                    </p>
                    <p className="text-xs text-[#636E72] mt-0.5">
                      All beneficiary data and documents are encrypted and
                      stored securely. Transfer only initiates upon verification.
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
                <Button
                  variant="outline"
                  onClick={() => setActiveView("portfolio")}
                  className="flex-1 rounded-xl h-12 border-gray-200"
                >
                  {t("cancel")}
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={
                    isSubmitting ||
                    !formData.name ||
                    !formData.relationship ||
                    !formData.email ||
                    !selectedDomainId
                  }
                  className="flex-1 bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl h-12 shadow-md shadow-[#0D7377]/20 disabled:opacity-50 active:scale-[0.98] transition-all"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    t("submit")
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
