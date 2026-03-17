import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "fil";

interface Translations {
  [key: string]: { en: string; fil: string };
}

const translations: Translations = {
  // Navigation
  search: { en: "Search Domains", fil: "Maghanap ng Domain" },
  myDomains: { en: "My Domains", fil: "Mga Domain Ko" },
  surveys: { en: "Surveys", fil: "Mga Survey" },
  profile: { en: "Profile", fil: "Profilo" },

  // Hero
  heroTitle: {
    en: "Secure Your Healthcare Digital Identity",
    fil: "I-secure ang Iyong Healthcare Digital Identity",
  },
  heroSubtitle: {
    en: "Register healthcare domains, assign beneficiaries, and participate in community surveys. Built for Filipino healthcare professionals.",
    fil: "Mag-register ng healthcare domain, magtalaga ng beneficiary, at sumali sa community surveys. Para sa mga Filipino healthcare professional.",
  },
  searchPlaceholder: {
    en: "Search for your healthcare domain...",
    fil: "Maghanap ng iyong healthcare domain...",
  },
  searchButton: { en: "Search", fil: "Hanapin" },

  // Domain
  available: { en: "Available", fil: "Available" },
  unavailable: { en: "Taken", fil: "Nakuha Na" },
  register: { en: "Register Now", fil: "Mag-register" },
  perYear: { en: "/year", fil: "/taon" },
  alternatives: {
    en: "Alternative Suggestions",
    fil: "Mga Alternatibong Mungkahi",
  },
  domainRegistered: {
    en: "Domain Registered Successfully!",
    fil: "Matagumpay na Na-register ang Domain!",
  },

  // Beneficiary
  addBeneficiary: {
    en: "Add Beneficiary",
    fil: "Magdagdag ng Beneficiary",
  },
  beneficiaryName: {
    en: "Beneficiary Full Name",
    fil: "Buong Pangalan ng Beneficiary",
  },
  relationship: { en: "Relationship", fil: "Relasyon" },
  contactEmail: { en: "Contact Email", fil: "Email ng Contact" },
  contactPhone: { en: "Contact Phone", fil: "Telepono ng Contact" },
  uploadDocuments: {
    en: "Upload Legal Documents",
    fil: "Mag-upload ng Legal Documents",
  },
  submit: { en: "Submit", fil: "Isumite" },
  cancel: { en: "Cancel", fil: "Kanselahin" },
  beneficiaryAssigned: {
    en: "Beneficiary assigned successfully!",
    fil: "Matagumpay na naitala ang beneficiary!",
  },

  // Survey
  availableSurveys: {
    en: "Available Surveys",
    fil: "Mga Available na Survey",
  },
  completedSurveys: {
    en: "Completed Surveys",
    fil: "Mga Natapos na Survey",
  },
  startSurvey: { en: "Start Survey", fil: "Simulan ang Survey" },
  continueSurvey: { en: "Continue", fil: "Magpatuloy" },
  nextQuestion: { en: "Next", fil: "Susunod" },
  previousQuestion: { en: "Previous", fil: "Nakaraan" },
  submitSurvey: { en: "Submit Survey", fil: "Isumite ang Survey" },
  surveyComplete: {
    en: "Survey Completed!",
    fil: "Natapos na ang Survey!",
  },
  thankYou: { en: "Thank you!", fil: "Salamat!" },
  yourInputHelps: {
    en: "Your input helps",
    fil: "Nakakatulong ang iyong sagot sa",
  },
  healthcareWorkers: {
    en: "healthcare workers",
    fil: "mga healthcare worker",
  },
  earnPoints: { en: "Earn Points", fil: "Kumita ng Points" },
  viewResults: { en: "View Results", fil: "Tingnan ang Resulta" },
  communityInsights: {
    en: "Community Insights",
    fil: "Mga Community Insights",
  },

  // Portfolio
  domainPortfolio: {
    en: "Domain Portfolio",
    fil: "Portfolio ng Domain",
  },
  renewalDate: { en: "Renewal Date", fil: "Petsa ng Pag-renew" },
  beneficiaryStatus: {
    en: "Beneficiary Status",
    fil: "Status ng Beneficiary",
  },
  assigned: { en: "Assigned", fil: "Naitala" },
  notAssigned: { en: "Not Assigned", fil: "Hindi pa Naitala" },
  renew: { en: "Renew", fil: "I-renew" },
  manage: { en: "Manage", fil: "Pamahalaan" },
  verified: { en: "Verified", fil: "Na-verify" },
  active: { en: "Active", fil: "Aktibo" },

  // Profile
  editProfile: { en: "Edit Profile", fil: "I-edit ang Profilo" },
  prcLicense: { en: "PRC License", fil: "PRC License" },
  verificationBadge: {
    en: "Verification Badge",
    fil: "Verification Badge",
  },
  paymentMethods: {
    en: "Payment Methods",
    fil: "Mga Paraan ng Pagbabayad",
  },
  language: { en: "Language", fil: "Wika" },

  // Payment
  selectPayment: {
    en: "Select Payment Method",
    fil: "Pumili ng Paraan ng Pagbabayad",
  },
  processPayment: {
    en: "Process Payment",
    fil: "Iproseso ang Bayad",
  },

  // General
  back: { en: "Back", fil: "Bumalik" },
  save: { en: "Save", fil: "I-save" },
  close: { en: "Close", fil: "Isara" },
  loading: { en: "Loading...", fil: "Naglo-load..." },
  joinCommunity: {
    en: "Join 5,000+ healthcare workers",
    fil: "Kasama mo ang 5,000+ healthcare workers",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
