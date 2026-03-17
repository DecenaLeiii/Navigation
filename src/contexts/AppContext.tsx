import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Domain {
  id: string;
  name: string;
  extension: string;
  registeredDate: string;
  expiryDate: string;
  beneficiary: Beneficiary | null;
  verified: boolean;
  status: "active" | "expiring" | "expired";
}

export interface Beneficiary {
  id: string;
  name: string;
  relationship: string;
  email: string;
  phone: string;
  documentsUploaded: boolean;
  assignedDate: string;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  category: string;
  totalQuestions: number;
  completedQuestions: number;
  incentivePoints: number;
  incentiveDescription: string;
  status: "available" | "in-progress" | "completed";
  impactCount: number;
  questions: SurveyQuestion[];
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: "multiple-choice" | "rating" | "text";
  options?: string[];
  answer?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  prcLicense: string;
  verified: boolean;
  points: number;
  avatarUrl: string;
}

type ActiveView =
  | "search"
  | "portfolio"
  | "surveys"
  | "profile"
  | "survey-detail"
  | "beneficiary"
  | "payment"
  | "survey-results";

interface AppContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  domains: Domain[];
  setDomains: React.Dispatch<React.SetStateAction<Domain[]>>;
  surveys: Survey[];
  setSurveys: React.Dispatch<React.SetStateAction<Survey[]>>;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  activeSurvey: Survey | null;
  setActiveSurvey: (survey: Survey | null) => void;
  activeDomain: Domain | null;
  setActiveDomain: (domain: Domain | null) => void;
  showConfetti: boolean;
  setShowConfetti: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialDomains: Domain[] = [
  {
    id: "1",
    name: "manila-cardiology",
    extension: ".health",
    registeredDate: "2024-01-15",
    expiryDate: "2025-01-15",
    beneficiary: {
      id: "b1",
      name: "Maria Santos",
      relationship: "Spouse",
      email: "maria@example.com",
      phone: "+63 912 345 6789",
      documentsUploaded: true,
      assignedDate: "2024-02-01",
    },
    verified: true,
    status: "active",
  },
  {
    id: "2",
    name: "drcruz-dental",
    extension: ".clinic",
    registeredDate: "2024-03-10",
    expiryDate: "2025-03-10",
    beneficiary: null,
    verified: true,
    status: "active",
  },
  {
    id: "3",
    name: "cebu-wellness",
    extension: ".care",
    registeredDate: "2023-06-20",
    expiryDate: "2024-12-20",
    beneficiary: null,
    verified: false,
    status: "expiring",
  },
];

const initialSurveys: Survey[] = [
  {
    id: "s1",
    title: "Telehealth Adoption in the Philippines",
    description:
      "Help us understand how telehealth is being adopted across Philippine healthcare facilities. Your insights shape future digital health policies.",
    category: "Digital Health",
    totalQuestions: 5,
    completedQuestions: 0,
    incentivePoints: 150,
    incentiveDescription: "₱100 GCash credit + 150 DomainCare points",
    status: "available",
    impactCount: 1200,
    questions: [
      {
        id: "q1",
        text: "How often does your practice use telehealth consultations?",
        type: "multiple-choice",
        options: ["Daily", "Weekly", "Monthly", "Rarely", "Never"],
      },
      {
        id: "q2",
        text: "What is the biggest challenge you face with telehealth?",
        type: "multiple-choice",
        options: [
          "Internet connectivity",
          "Patient adoption",
          "Technology costs",
          "Regulatory compliance",
          "Training staff",
        ],
      },
      {
        id: "q3",
        text: "Rate your overall satisfaction with current telehealth tools (1-5)",
        type: "rating",
      },
      {
        id: "q4",
        text: "What telehealth features would most benefit your patients?",
        type: "text",
      },
      {
        id: "q5",
        text: "Would you recommend telehealth to fellow healthcare professionals?",
        type: "multiple-choice",
        options: [
          "Strongly Recommend",
          "Recommend",
          "Neutral",
          "Not Recommend",
          "Strongly Not Recommend",
        ],
      },
    ],
  },
  {
    id: "s2",
    title: "Healthcare Worker Well-being Survey",
    description:
      "We care about our healthcare heroes. Share your experiences to help improve working conditions across the country.",
    category: "Well-being",
    totalQuestions: 4,
    completedQuestions: 4,
    incentivePoints: 100,
    incentiveDescription: "₱75 GCash credit + 100 DomainCare points",
    status: "completed",
    impactCount: 3400,
    questions: [
      {
        id: "q1",
        text: "How would you rate your work-life balance?",
        type: "rating",
        answer: "3",
      },
      {
        id: "q2",
        text: "What support do you most need from your employer?",
        type: "multiple-choice",
        options: [
          "Mental health support",
          "Better compensation",
          "Flexible hours",
          "Training opportunities",
          "Childcare support",
        ],
        answer: "Mental health support",
      },
      {
        id: "q3",
        text: "How many hours do you typically work per week?",
        type: "multiple-choice",
        options: ["Less than 40", "40-48", "48-56", "56-64", "More than 64"],
        answer: "48-56",
      },
      {
        id: "q4",
        text: "Share any additional thoughts on improving healthcare worker conditions.",
        type: "text",
        answer: "We need better staffing ratios.",
      },
    ],
  },
  {
    id: "s3",
    title: "Digital Health Literacy Assessment",
    description:
      "Assess digital health literacy among Filipino patients and help develop better health education materials.",
    category: "Education",
    totalQuestions: 6,
    completedQuestions: 3,
    incentivePoints: 200,
    incentiveDescription: "₱150 GCash credit + 200 DomainCare points",
    status: "in-progress",
    impactCount: 890,
    questions: [
      {
        id: "q1",
        text: "What percentage of your patients use health apps?",
        type: "multiple-choice",
        options: [
          "Less than 10%",
          "10-25%",
          "25-50%",
          "50-75%",
          "More than 75%",
        ],
        answer: "10-25%",
      },
      {
        id: "q2",
        text: "Rate patient understanding of digital health records (1-5)",
        type: "rating",
        answer: "2",
      },
      {
        id: "q3",
        text: "What are the main barriers to digital health adoption for patients?",
        type: "text",
        answer: "Many patients lack smartphone access and digital literacy.",
      },
      {
        id: "q4",
        text: "How effective is your current patient education approach?",
        type: "rating",
      },
      {
        id: "q5",
        text: "Which digital health tools do you use most?",
        type: "multiple-choice",
        options: [
          "EHR systems",
          "Telemedicine platforms",
          "Health monitoring apps",
          "Patient portals",
          "None",
        ],
      },
      {
        id: "q6",
        text: "What digital health education topics are most needed?",
        type: "text",
      },
    ],
  },
];

const initialProfile: UserProfile = {
  name: "Dr. Juan Dela Cruz",
  email: "dr.juandelacruz@example.com",
  phone: "+63 917 123 4567",
  prcLicense: "PRC-0123456",
  verified: true,
  points: 450,
  avatarUrl: "",
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeView, setActiveView] = useState<ActiveView>("search");
  const [domains, setDomains] = useState<Domain[]>(initialDomains);
  const [surveys, setSurveys] = useState<Survey[]>(initialSurveys);
  const [userProfile, setUserProfile] =
    useState<UserProfile>(initialProfile);
  const [activeSurvey, setActiveSurvey] = useState<Survey | null>(null);
  const [activeDomain, setActiveDomain] = useState<Domain | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        domains,
        setDomains,
        surveys,
        setSurveys,
        userProfile,
        setUserProfile,
        activeSurvey,
        setActiveSurvey,
        activeDomain,
        setActiveDomain,
        showConfetti,
        setShowConfetti,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
