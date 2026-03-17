import { useLanguage } from "@/contexts/LanguageContext";
import { useApp, Survey } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  ClipboardList,
  ArrowRight,
  Star,
  Gift,
  Users,
  BarChart3,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

export function SurveyDashboardPage() {
  const { t } = useLanguage();
  const { surveys, setActiveView, setActiveSurvey } = useApp();

  const availableSurveys = surveys.filter((s) => s.status === "available");
  const inProgressSurveys = surveys.filter((s) => s.status === "in-progress");
  const completedSurveys = surveys.filter((s) => s.status === "completed");

  const totalPoints = surveys
    .filter((s) => s.status === "completed")
    .reduce((sum, s) => sum + s.incentivePoints, 0);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Digital Health":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Well-being":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Education":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: Survey["status"]) => {
    switch (status) {
      case "available":
        return Sparkles;
      case "in-progress":
        return Clock;
      case "completed":
        return CheckCircle2;
    }
  };

  const renderSurveyCard = (survey: Survey, index: number) => {
    const StatusIcon = getStatusIcon(survey.status);
    const progress = (survey.completedQuestions / survey.totalQuestions) * 100;

    return (
      <motion.div
        key={survey.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08 }}
        className="bg-white rounded-2xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.04)] hover:shadow-[0_12px_32px_rgba(13,115,119,0.08)] transition-all duration-300 overflow-hidden"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <Badge className={`${getCategoryColor(survey.category)} text-[10px]`}>
                  {survey.category}
                </Badge>
                {survey.status === "completed" && (
                  <Badge className="bg-green-50 text-green-700 border-green-200 text-[10px]">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Completed
                  </Badge>
                )}
                {survey.status === "in-progress" && (
                  <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[10px]">
                    <Clock className="w-3 h-3 mr-1" />
                    In Progress
                  </Badge>
                )}
              </div>
              <h3 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif]">
                {survey.title}
              </h3>
              <p className="text-sm text-[#636E72] mt-1 line-clamp-2">
                {survey.description}
              </p>
            </div>
          </div>

          {/* Progress */}
          {(survey.status === "in-progress" || survey.status === "completed") && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-[#636E72] mb-1.5">
                <span>{survey.completedQuestions}/{survey.totalQuestions} questions</span>
                <span className="font-semibold">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-[#0D7377]/10 [&>div]:bg-[#0D7377]" />
            </div>
          )}

          {/* Incentive & Impact */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-sm">
              <Gift className="w-4 h-4 text-[#FF6B6B]" />
              <span className="text-[#636E72]">{survey.incentiveDescription}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#636E72] mb-4">
            <Users className="w-3.5 h-3.5 text-[#0D7377]" />
            <span>
              {t("yourInputHelps")}{" "}
              <span className="font-semibold text-[#0D7377]">
                {survey.impactCount.toLocaleString()}
              </span>{" "}
              {t("healthcareWorkers")}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {survey.status === "available" && (
              <Button
                onClick={() => {
                  setActiveSurvey(survey);
                  setActiveView("survey-detail");
                }}
                className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl shadow-md shadow-[#0D7377]/20 active:scale-[0.98] transition-all"
              >
                {t("startSurvey")}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            {survey.status === "in-progress" && (
              <Button
                onClick={() => {
                  setActiveSurvey(survey);
                  setActiveView("survey-detail");
                }}
                className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl shadow-md shadow-[#0D7377]/20 active:scale-[0.98] transition-all"
              >
                {t("continueSurvey")}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            {survey.status === "completed" && (
              <Button
                variant="outline"
                onClick={() => {
                  setActiveSurvey(survey);
                  setActiveView("survey-results");
                }}
                className="rounded-xl border-[#0D7377]/20 text-[#0D7377] hover:bg-[#0D7377]/5"
              >
                <BarChart3 className="w-4 h-4 mr-1" />
                {t("viewResults")}
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    );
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
          {t("surveys")}
        </h1>
        <p className="text-[#636E72]">
          Shape Philippine healthcare policy and earn rewards.
        </p>
      </motion.div>

      {/* Points Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-gradient-to-r from-[#0D7377] to-[#0D7377]/80 rounded-2xl p-6 sm:p-8 mb-10 text-white shadow-lg shadow-[#0D7377]/20"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <span className="text-sm font-medium text-white/80">Your DomainCare Points</span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-['Fraunces',serif]">
              {totalPoints} pts
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div>
              <div className="text-2xl font-bold font-['Fraunces',serif]">
                {completedSurveys.length}
              </div>
              <div className="text-white/70">{t("completedSurveys")}</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <div className="text-2xl font-bold font-['Fraunces',serif]">
                {availableSurveys.length}
              </div>
              <div className="text-white/70">{t("availableSurveys")}</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* In Progress */}
      {inProgressSurveys.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif] mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            Continue Where You Left Off
          </h2>
          <div className="space-y-4">
            {inProgressSurveys.map((s, i) => renderSurveyCard(s, i))}
          </div>
        </div>
      )}

      {/* Available */}
      {availableSurveys.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif] mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#0D7377]" />
            {t("availableSurveys")}
          </h2>
          <div className="space-y-4">
            {availableSurveys.map((s, i) => renderSurveyCard(s, i))}
          </div>
        </div>
      )}

      {/* Completed */}
      {completedSurveys.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif] mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            {t("completedSurveys")}
          </h2>
          <div className="space-y-4">
            {completedSurveys.map((s, i) => renderSurveyCard(s, i))}
          </div>
        </div>
      )}
    </div>
  );
}
