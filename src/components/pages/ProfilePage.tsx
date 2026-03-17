import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Shield,
  CheckCircle2,
  Star,
  Globe,
  CreditCard,
  Languages,
  Bell,
  Lock,
  Edit3,
  Save,
  X,
  Award,
  FileText,
} from "lucide-react";

export function ProfilePage() {
  const { language, setLanguage, t } = useLanguage();
  const { userProfile, setUserProfile, domains, surveys } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(userProfile);

  const completedSurveys = surveys.filter((s) => s.status === "completed").length;
  const totalPoints = surveys
    .filter((s) => s.status === "completed")
    .reduce((sum, s) => sum + s.incentivePoints, 0);

  const handleSave = () => {
    setUserProfile(editData);
    setIsEditing(false);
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
          {t("profile")}
        </h1>
        <p className="text-[#636E72]">Manage your account and preferences.</p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] overflow-hidden"
        >
          {/* Profile Banner */}
          <div className="h-28 bg-gradient-to-r from-[#0D7377] to-[#0D7377]/70 relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%222%22%20cy%3D%222%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.1%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
          </div>

          <div className="px-6 sm:px-8 pb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-12 mb-6">
              <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center border-4 border-white">
                <div className="w-20 h-20 bg-[#0D7377]/10 rounded-2xl flex items-center justify-center">
                  <User className="w-10 h-10 text-[#0D7377]" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-bold text-[#2D3436] font-['Fraunces',serif]">
                    {userProfile.name}
                  </h2>
                  {userProfile.verified && (
                    <Badge className="bg-[#0D7377]/10 text-[#0D7377] border-[#0D7377]/20 text-[10px]">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {t("verified")}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-[#636E72]">{userProfile.email}</p>
              </div>
              <Button
                variant={isEditing ? "outline" : "ghost"}
                onClick={() => {
                  if (isEditing) {
                    setIsEditing(false);
                    setEditData(userProfile);
                  } else {
                    setIsEditing(true);
                  }
                }}
                className="rounded-xl text-sm"
              >
                {isEditing ? (
                  <>
                    <X className="w-4 h-4 mr-1" /> {t("cancel")}
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4 mr-1" /> {t("editProfile")}
                  </>
                )}
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { icon: Globe, value: domains.length, label: "Domains" },
                { icon: Star, value: totalPoints, label: "Points" },
                { icon: Award, value: completedSurveys, label: "Surveys" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 bg-[#FAF8F3] rounded-2xl"
                >
                  <stat.icon className="w-5 h-5 text-[#0D7377] mx-auto mb-1" />
                  <div className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#636E72]">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Edit Form */}
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 border-t border-gray-100 pt-6"
              >
                <div>
                  <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#0D7377]" /> Full Name
                  </Label>
                  <Input
                    value={editData.name}
                    onChange={(e) =>
                      setEditData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="h-12 rounded-xl border-gray-200"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#0D7377]" /> Email
                    </Label>
                    <Input
                      value={editData.email}
                      onChange={(e) =>
                        setEditData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold text-[#2D3436] mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#0D7377]" /> Phone
                    </Label>
                    <Input
                      value={editData.phone}
                      onChange={(e) =>
                        setEditData((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSave}
                  className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl h-12 w-full shadow-md mt-2"
                >
                  <Save className="w-4 h-4 mr-2" /> {t("save")}
                </Button>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* PRC Verification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#0D7377]/10 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#0D7377]" />
            </div>
            <div>
              <h3 className="font-bold text-[#2D3436] font-['Fraunces',serif]">
                {t("prcLicense")} Verification
              </h3>
              <p className="text-xs text-[#636E72]">Professional Regulation Commission</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#0D7377]" />
              <div>
                <span className="font-['JetBrains_Mono',monospace] font-medium text-[#2D3436]">
                  {userProfile.prcLicense}
                </span>
                <div className="text-xs text-[#636E72]">License Number</div>
              </div>
            </div>
            {userProfile.verified ? (
              <Badge className="bg-green-50 text-green-700 border-green-200">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            ) : (
              <Button size="sm" className="bg-[#0D7377] text-white rounded-xl">
                Verify Now
              </Button>
            )}
          </div>
        </motion.div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] p-6 sm:p-8"
        >
          <h3 className="font-bold text-[#2D3436] font-['Fraunces',serif] mb-5">
            Settings
          </h3>

          <div className="space-y-4">
            {/* Language */}
            <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl">
              <div className="flex items-center gap-3">
                <Languages className="w-5 h-5 text-[#0D7377]" />
                <div>
                  <span className="font-medium text-[#2D3436]">{t("language")}</span>
                  <div className="text-xs text-[#636E72]">
                    {language === "en" ? "English" : "Filipino (Tagalog)"}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setLanguage(language === "en" ? "fil" : "en")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#0D7377]/20 text-sm font-medium text-[#0D7377] hover:bg-[#0D7377]/5 transition-colors"
              >
                🇵🇭 {language === "en" ? "Switch to Filipino" : "Switch to English"}
              </button>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#0D7377]" />
                <div>
                  <span className="font-medium text-[#2D3436]">Renewal Notifications</span>
                  <div className="text-xs text-[#636E72]">60, 30, 7 days before expiry</div>
                </div>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#0D7377]" />
            </div>

            {/* Payment */}
            <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-[#0D7377]" />
                <div>
                  <span className="font-medium text-[#2D3436]">{t("paymentMethods")}</span>
                  <div className="text-xs text-[#636E72]">GCash, PayMaya, Credit Card</div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-[#0D7377] rounded-xl">
                {t("manage")}
              </Button>
            </div>

            {/* Security */}
            <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#0D7377]" />
                <div>
                  <span className="font-medium text-[#2D3436]">Security</span>
                  <div className="text-xs text-[#636E72]">Password, 2FA settings</div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-[#0D7377] rounded-xl">
                {t("manage")}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
