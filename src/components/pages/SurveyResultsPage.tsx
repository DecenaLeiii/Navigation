import { useLanguage } from "@/contexts/LanguageContext";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  Users,
  TrendingUp,
  PieChart,
} from "lucide-react";

const CHART_COLORS = ["#0D7377", "#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF"];

export function SurveyResultsPage() {
  const { t } = useLanguage();
  const { activeSurvey, setActiveView } = useApp();

  if (!activeSurvey) return null;

  // Generate mock chart data for visualization
  const mockBarData = [
    { label: "Strongly Agree", value: 42 },
    { label: "Agree", value: 28 },
    { label: "Neutral", value: 18 },
    { label: "Disagree", value: 8 },
    { label: "Strongly Disagree", value: 4 },
  ];

  const mockPieData = [
    { label: "Internet Connectivity", value: 35, color: CHART_COLORS[0] },
    { label: "Patient Adoption", value: 25, color: CHART_COLORS[1] },
    { label: "Technology Costs", value: 20, color: CHART_COLORS[2] },
    { label: "Regulatory", value: 12, color: CHART_COLORS[3] },
    { label: "Staff Training", value: 8, color: CHART_COLORS[4] },
  ];

  const maxBarValue = Math.max(...mockBarData.map((d) => d.value));

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Back */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
        <Button
          variant="ghost"
          onClick={() => setActiveView("surveys")}
          className="text-[#636E72] hover:text-[#2D3436] rounded-xl -ml-2"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("back")}
        </Button>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
            {t("communityInsights")}
          </h1>
          <p className="text-[#636E72]">{activeSurvey.title}</p>
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-3 gap-4 mb-10"
        >
          {[
            {
              icon: Users,
              value: activeSurvey.impactCount.toLocaleString(),
              label: "Respondents",
            },
            {
              icon: TrendingUp,
              value: "94%",
              label: "Completion Rate",
            },
            {
              icon: BarChart3,
              value: activeSurvey.totalQuestions.toString(),
              label: "Questions",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 border border-[#0D7377]/5 shadow-[0_4px_16px_rgba(13,115,119,0.04)] text-center"
            >
              <div className="w-10 h-10 bg-[#0D7377]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <stat.icon className="w-5 h-5 text-[#0D7377]" />
              </div>
              <div className="text-xl font-bold text-[#2D3436] font-['Fraunces',serif]">
                {stat.value}
              </div>
              <div className="text-xs text-[#636E72] font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] p-6 sm:p-8 mb-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-[#0D7377]" />
            <h3 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif]">
              Response Distribution
            </h3>
          </div>

          <div className="space-y-4">
            {mockBarData.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + index * 0.08 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[#2D3436]">{item.label}</span>
                  <span className="text-sm font-bold text-[#0D7377]">{item.value}%</span>
                </div>
                <div className="h-8 bg-[#0D7377]/5 rounded-xl overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.value / maxBarValue) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                    className="h-full rounded-xl"
                    style={{
                      backgroundColor: CHART_COLORS[index % CHART_COLORS.length],
                      opacity: 0.8,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pie Chart (simplified visual) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] p-6 sm:p-8 mb-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-[#0D7377]" />
            <h3 className="text-lg font-bold text-[#2D3436] font-['Fraunces',serif]">
              Key Challenges Identified
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8">
            {/* Visual Pie */}
            <div className="relative w-48 h-48 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {(() => {
                  let cumulativePercent = 0;
                  return mockPieData.map((item, index) => {
                    const startPercent = cumulativePercent;
                    cumulativePercent += item.value;
                    const startAngle = (startPercent / 100) * Math.PI * 2;
                    const endAngle = (cumulativePercent / 100) * Math.PI * 2;
                    const largeArc = item.value > 50 ? 1 : 0;

                    const x1 = 50 + 40 * Math.cos(startAngle);
                    const y1 = 50 + 40 * Math.sin(startAngle);
                    const x2 = 50 + 40 * Math.cos(endAngle);
                    const y2 = 50 + 40 * Math.sin(endAngle);

                    return (
                      <motion.path
                        key={item.label}
                        d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={item.color}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      />
                    );
                  });
                })()}
              </svg>
            </div>

            {/* Legend */}
            <div className="space-y-3 flex-1">
              {mockPieData.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1">
                    <span className="text-sm text-[#2D3436]">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-[#0D7377]">{item.value}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0D7377]/5 rounded-2xl p-6 text-center"
        >
          <p className="text-sm text-[#636E72]">
            📊 All data is anonymized and aggregated. Individual responses are never shared.
            <br />
            <span className="text-[#0D7377] font-medium">
              These insights help shape healthcare policies for{" "}
              {activeSurvey.impactCount.toLocaleString()}+ healthcare workers across the Philippines.
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
