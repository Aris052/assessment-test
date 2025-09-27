export const assessmentSteps = [
  {
    id: 1,
    title: "Why Triple I Stands Out",
    subtitle: "",
    questions: [
      {
        id: "industry",
        label: "What industry best describes your company?",
        type: "select",
        options: [
          { value: "technology", label: "Technology" },
          { value: "finance", label: "Finance" },
          { value: "manufacturing", label: "Manufacturing" },
          { value: "retail", label: "Retail" },
          { value: "healthcare", label: "Healthcare" },
          { value: "energy", label: "Energy" },
          { value: "other", label: "Other" }
        ]
      },
      {
        id: "companySize",
        label: "What is your company Size?",
        type: "select",
        options: [
          { value: "startup", label: "Startup (1-10 employees)" },
          { value: "small", label: "Small (11-50 employees)" },
          { value: "medium", label: "Medium (51-200 employees)" },
          { value: "large", label: "Large (201-1000 employees)" },
          { value: "enterprise", label: "Enterprise (1000+ employees)" }
        ]
      },
      {
        id: "region",
        label: "Which region(s) do you operate in?",
        type: "select",
        options: [
          { value: "north-america", label: "North America" },
          { value: "europe", label: "Europe" },
          { value: "asia", label: "Asia" },
          { value: "latin-america", label: "Latin America" },
          { value: "africa", label: "Africa" },
          { value: "oceania", label: "Oceania" },
          { value: "global", label: "Global" }
        ]
      },
      {
        id: "esgMandatory",
        label: "Is ESG report mandatory for your company?",
        type: "select",
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "voluntary", label: "Voluntary" },
          { value: "planning", label: "Planning to implement" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "ESG Status & Goals",
    subtitle: "",
    questions: [
      {
        id: "esgStage",
        label: "How would you describe your current ESG reporting stage? (select one)",
        type: "select",
        options: [
          { value: "not-started", label: "Not started" },
          { value: "planning", label: "Planning phase" },
          { value: "early-stage", label: "Early stage implementation" },
          { value: "developing", label: "Developing processes" },
          { value: "mature", label: "Mature reporting system" }
        ]
      },
      {
        id: "esgFrameworks",
        label: "Which ESG frameworks are you focusing on?",
        type: "select",
        options: [
          { value: "none", label: "None yet" },
          { value: "gri", label: "GRI" },
          { value: "sasb", label: "SASB" },
          { value: "tcfd", label: "TCFD" },
          { value: "multiple", label: "Multiple frameworks" }
        ]
      },
      {
        id: "mainChallenges",
        label: "What are your main challenges in ESG reporting?",
        type: "select",
        options: [
          { value: "data-collection", label: "Data collection" },
          { value: "framework-complexity", label: "Framework complexity" },
          { value: "resource-constraints", label: "Resource constraints" },
          { value: "stakeholder-expectations", label: "Stakeholder expectations" },
          { value: "regulatory-compliance", label: "Regulatory compliance" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Demand Validation",
    subtitle: "",
    questions: [
      {
        id: "universalKpis",
        label: "Do you have access to data for \"universal\" ESG KPIs (e.g., GHG Scope 1, gender ratio, turnover rate, etc.)?",
        type: "select",
        options: [
          { value: "yes-all", label: "Yes, we have all key metrics" },
          { value: "yes-some", label: "Yes, we have some metrics" },
          { value: "no-access", label: "No, we don't have access" },
          { value: "unknown", label: "Not sure what metrics we need" }
        ]
      },
      {
        id: "dataQuality",
        label: "How would you rate the quality of your current ESG data?",
        type: "select",
        options: [
          { value: "excellent", label: "Excellent - complete and accurate" },
          { value: "good", label: "Good - mostly complete" },
          { value: "fair", label: "Fair - some gaps" },
          { value: "poor", label: "Poor - many gaps" }
        ]
      },
      {
        id: "reportingFrequency",
        label: "How often do you currently report on ESG metrics?",
        type: "select",
        options: [
          { value: "real-time", label: "Real-time monitoring" },
          { value: "monthly", label: "Monthly" },
          { value: "quarterly", label: "Quarterly" },
          { value: "annually", label: "Annually" },
          { value: "irregular", label: "Irregularly" }
        ]
      },
      {
        id: "stakeholderPressure",
        label: "How much pressure do you feel from stakeholders regarding ESG reporting?",
        type: "select",
        options: [
          { value: "high", label: "High pressure" },
          { value: "moderate", label: "Moderate pressure" },
          { value: "low", label: "Low pressure" },
          { value: "none", label: "No pressure" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Get Your ESG Snapshot",
    subtitle: "",
    questions: [],
    isContactForm: true
  },
];
