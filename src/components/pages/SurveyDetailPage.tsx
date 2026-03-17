import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Check,
  Gift,
  Users,
  Sparkles,
} from "lucide-react";

export function SurveyDetailPage() {
  const { t } = useLanguage();
  const {
    activeSurvey,
    setSurveys,
    setActiveView,
    setShowConfetti,
    setActiveSurvey,
  } = useApp();

  const [currentStep, setCurrentStep] = useState(
    activeSurvey?.completedQuestions || 0
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!activeSurvey) {
    return null;
  }

  const questions = activeSurvey.questions;
  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const isLastQuestion = currentStep === questions.length - 1;

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleSubmit();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setSurveys((prev) =>
        prev.map((s) =>
          s.id === activeSurvey.id
            ? {
                ...s,
                status: "completed" as const,
                completedQuestions: s.totalQuestions,
              }
            : s
        )
      );
      setIsSubmitting(false);
      setIsComplete(true);
      setShowConfetti(true);
    }, 1500);
  };

  const renderQuestion = () => {
    if (!currentQuestion) return null;

    switch (currentQuestion.type) {
      case "multiple-choice":
        return (
          <RadioGroup
            value={answers[currentQuestion.id] || ""}
            onValueChange={handleAnswer}
            className="space-y-3"
          >
            {currentQuestion.options?.map((option) => (
              <label
                key={option}
                className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  answers[currentQuestion.id] === option
                    ? "border-[#0D7377] bg-[#0D7377]/5"
                    : "border-gray-100 hover:border-[#0D7377]/30"
                }`}
              >
                <RadioGroupItem value={option} className="text-[#0D7377]" />
                <span className="text-[#2D3436] font-medium">{option}</span>
              </label>
            ))}
          </RadioGroup>
        );

      case "rating":
        return (
          <div className="flex items-center justify-center gap-3 py-8">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => handleAnswer(rating.toString())}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 ${
                  answers[currentQuestion.id] === rating.toString()
                    ? "bg-[#0D7377] text-white shadow-lg shadow-[#0D7377]/30 scale-110"
                    : "bg-gray-100 text-[#636E72] hover:bg-[#0D7377]/10 hover:text-[#0D7377]"
                }`}
              >
                <Star
                  className={`w-6 h-6 ${
                    answers[currentQuestion.id] &&
                    parseInt(answers[currentQuestion.id]) >= rating
                      ? "fill-current"
                      : ""
                  }`}
                />
              </button>
            ))}
          </div>
        );

      case "text":
        return (
          <Textarea
            value={answers[currentQuestion.id] || ""}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder="Share your thoughts..."
            className="min-h-[120px] rounded-2xl border-gray-200 focus-visible:ring-[#0D7377] resize-none p-4"
          />
        );
    }
  };

  if (isComplete) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center py-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", tension: 300, friction: 20, delay: 0.3 }}
            className="w-24 h-24 bg-[#0D7377]/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles className="w-12 h-12 text-[#0D7377]" />
          </motion.div>

          <h2 className="text-3xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
            {t("thankYou")}
          </h2>
          <h3 className="text-xl text-[#0D7377] font-semibold mb-4">
            {t("surveyComplete")}
          </h3>

          <div className="bg-[#0D7377]/5 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-[#0D7377]" />
              <span className="text-sm text-[#636E72]">
                {t("yourInputHelps")}
              </span>
            </div>
            <div className="text-2xl font-bold text-[#0D7377] font-['Fraunces',serif]">
              {activeSurvey.impactCount.toLocaleString()}{" "}
              <span className="text-base font-normal">{t("healthcareWorkers")}</span>
            </div>
          </div>

          <div className="bg-[#FF6B6B]/5 rounded-2xl p-4 mb-8 flex items-center justify-center gap-3">
            <Gift className="w-5 h-5 text-[#FF6B6B]" />
            <span className="font-semibold text-[#2D3436]">
              +{activeSurvey.incentivePoints} pts earned!
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              onClick={() => setActiveView("survey-results")}
              className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl h-12 shadow-md"
            >
              {t("viewResults")}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => setActiveView("surveys")}
              className="text-[#636E72] rounded-xl h-12"
            >
              Back to Surveys
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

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

      <div className="max-w-2xl mx-auto">
        {/* Survey Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3436] font-['Fraunces',serif] mb-2">
            {activeSurvey.title}
          </h1>
          <p className="text-sm text-[#636E72]">{activeSurvey.description}</p>
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between text-sm text-[#636E72] mb-2">
            <span>
              Question {currentStep + 1} of {questions.length}
            </span>
            <span className="font-semibold text-[#0D7377]">{Math.round(progress)}%</span>
          </div>
          <Progress
            value={progress}
            className="h-3 bg-[#0D7377]/10 [&>div]:bg-[#0D7377] [&>div]:transition-all [&>div]:duration-500"
          />
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl border border-[#0D7377]/5 shadow-[0_8px_24px_rgba(13,115,119,0.06)] p-6 sm:p-8"
          >
            <div className="mb-6">
              <span className="text-xs font-semibold text-[#0D7377] bg-[#0D7377]/10 px-2.5 py-1 rounded-lg">
                {currentQuestion?.type === "multiple-choice"
                  ? "Multiple Choice"
                  : currentQuestion?.type === "rating"
                  ? "Rating"
                  : "Open-ended"}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-[#2D3436] mb-6">
              {currentQuestion?.text}
            </h3>

            {renderQuestion()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mt-6"
        >
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="text-[#636E72] hover:text-[#2D3436] rounded-xl disabled:opacity-30"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t("previousQuestion")}
          </Button>

          <Button
            onClick={handleNext}
            disabled={!answers[currentQuestion?.id] || isSubmitting}
            className="bg-[#0D7377] hover:bg-[#0a5c5f] text-white rounded-xl shadow-md shadow-[#0D7377]/20 disabled:opacity-50 active:scale-[0.98] transition-all"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting...
              </div>
            ) : isLastQuestion ? (
              <>
                {t("submitSurvey")}
                <Check className="w-4 h-4 ml-1" />
              </>
            ) : (
              <>
                {t("nextQuestion")}
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
