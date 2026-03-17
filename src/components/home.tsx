import { LanguageProvider } from "@/contexts/LanguageContext";
import { AppProvider, useApp } from "@/contexts/AppContext";
import { Layout } from "@/components/Layout";
import { DomainSearchPage } from "@/components/pages/DomainSearchPage";
import { DomainPortfolioPage } from "@/components/pages/DomainPortfolioPage";
import { BeneficiaryPage } from "@/components/pages/BeneficiaryPage";
import { SurveyDashboardPage } from "@/components/pages/SurveyDashboardPage";
import { SurveyDetailPage } from "@/components/pages/SurveyDetailPage";
import { SurveyResultsPage } from "@/components/pages/SurveyResultsPage";
import { ProfilePage } from "@/components/pages/ProfilePage";

function AppContent() {
  const { activeView } = useApp();

  const renderView = () => {
    switch (activeView) {
      case "search":
        return <DomainSearchPage />;
      case "portfolio":
        return <DomainPortfolioPage />;
      case "beneficiary":
        return <BeneficiaryPage />;
      case "surveys":
        return <SurveyDashboardPage />;
      case "survey-detail":
        return <SurveyDetailPage />;
      case "survey-results":
        return <SurveyResultsPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <DomainSearchPage />;
    }
  };

  return <Layout>{renderView()}</Layout>;
}

function Home() {
  return (
    <LanguageProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </LanguageProvider>
  );
}

export default Home;
