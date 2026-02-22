/**
 * Mock Data for Donate Page
 * Support Vision International Nursery and Primary School
 */

export const MOCK_DONATE_HERO = {
  title: "Support Vision International",
  subtitle: "Help us provide quality education and holistic development for every learner",
  description:
    "Your generous contribution enables us to maintain world-class infrastructure, provide scholarships, and ensure that every child receives quality education with strong Islamic values and moral development.",
  imageUrl: "/vision/Compound3.JPG",
};

export const MOCK_DONATION_METHODS = [
  {
    id: 1,
    name: "MTN Mobile Money",
    description: "Fast and secure mobile money transfer",
    icon: "smartphone",
    color: "from-yellow-400 to-yellow-600",
    details: {
      accountName: "Vision International School",
      accountNumber: "+256 702 123 456",
      instructions: [
        "Dial *165# on your MTN line",
        "Select 'Send Money'",
        "Enter the number: +256 702 123 456",
        "Enter amount and confirm",
      ],
    },
    featured: true,
  },
  {
    id: 2,
    name: "Airtel Money",
    description: "Simple and reliable mobile payments",
    icon: "smartphone",
    color: "from-red-500 to-red-700",
    details: {
      accountName: "Vision International School",
      accountNumber: "+256 750 123 456",
      instructions: [
        "Dial *185# on your Airtel line",
        "Select 'Send Money'",
        "Enter the number: +256 750 123 456",
        "Enter amount and confirm",
      ],
    },
    featured: true,
  },
  {
    id: 3,
    name: "Bank Card (ATM)",
    description: "Donate via credit or debit card",
    icon: "credit-card",
    color: "from-blue-500 to-indigo-600",
    details: {
      accountName: "Vision International Nursery and Primary School",
      bankName: "Stanbic Bank Uganda",
      accountNumber: "0123456789",
      branch: "Kampala Main Branch",
      swiftCode: "SBICUGKX",
      instructions: [
        "Visit any Stanbic Bank branch or ATM",
        "Use the account number: 0123456789",
        "Provide account name: Vision International School",
        "Complete the deposit",
        "Keep receipt for your records",
      ],
    },
  },
  {
    id: 4,
    name: "Direct Bank Transfer",
    description: "Donate directly to our school account",
    icon: "send",
    color: "from-green-500 to-emerald-600",
    details: {
      accountName: "Vision International School",
      bankName: "Stanbic Bank Uganda",
      accountNumber: "0123456789",
      swiftCode: "SBICUGKX",
      instructions: [
        "Use online banking or visit your bank",
        "Select 'Send Funds' or 'Transfer'",
        "Enter Vision International details",
        "Specify donation amount",
        "Complete and confirm transfer",
      ],
    },
  },
];

export const MOCK_DONATION_PACKAGES = [
  {
    id: 1,
    name: "Monthly Supporter",
    amount: "UGX 200,000",
    usd: "$55",
    description: "Support monthly school operations",
    features: [
      "Regular monthly giving",
      "Recognition on our website",
      "Quarterly impact updates",
      "Donation receipt for tax purposes",
    ],
    icon: "heart",
    color: "from-blue-600 to-cyan-500",
    popular: false,
  },
  {
    id: 2,
    name: "Scholar Sponsor",
    amount: "UGX 1,500,000",
    usd: "$405",
    description: "Full scholarship for one learner",
    features: [
      "Tuition and fees for one student",
      "Learning materials and books",
      "Monthly donor updates",
      "Meet your sponsored learner",
      "Annual progress reports",
    ],
    icon: "book-open",
    color: "from-blue-700 to-teal-600",
    popular: true,
  },
  {
    id: 3,
    name: "Infrastructure Builder",
    amount: "UGX 5,000,000",
    usd: "$1,350",
    description: "Support school facilities and equipment",
    features: [
      "Classroom equipment/furniture",
      "Laboratory setup",
      "Technology resources",
      "Recognition as major donor",
      "Quarterly impact reports",
    ],
    icon: "building",
    color: "from-sky-500 to-blue-600",
    popular: false,
  },
];

export const MOCK_IMPACT_STATS = [
  {
    label: "Students Enrolled",
    value: "200+",
    icon: "users",
  },
  {
    label: "Scholarships Provided",
    value: "45",
    icon: "award",
  },
  {
    label: "Experienced Teachers",
    value: "15+",
    icon: "user-check",
  },
  {
    label: "Success Rate",
    value: "99%",
    icon: "trending-up",
  },
];

export const MOCK_DONATE_CTA = {
  title: "Invest in Education, Invest in Future",
  description:
    "Your support helps us provide quality education, strong Islamic values, and holistic development for every learner.",
  primaryButton: {
    text: "Donate Now",
    href: "#donate-form",
  },
  secondaryButton: {
    text: "Learn More",
    href: "/about",
  },
};

export const MOCK_DONATION_TESTIMONIALS = [
  {
    id: 1,
    name: "Hajji Ahmed Mpigi",
    role: "Monthly Donor",
    content:
      "Supporting Vision International's mission feels like investing in the future of our community. The quality of education and Islamic values integration is remarkable.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  },
  {
    id: 2,
    name: "Mrs. Zainab Kibira",
    role: "Scholarship Sponsor",
    content:
      "I sponsor one student annually, and it's deeply fulfilling to see her thrive academically and spiritually. The school's holistic approach really makes a difference.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  },
  {
    id: 3,
    name: "Zainab Kasozi",
    role: "One-time Donor",
    content:
      "I donated during Ramadan and received a beautiful impact report. Knowing exactly how my contribution helped made all the difference.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  },
];

export const MOCK_FAQ_DONATE = [
  {
    id: 1,
    question: "Is my donation tax-deductible?",
    answer:
      "Yes, HCU is a registered non-profit organization in Uganda. We provide tax receipts for all donations above UGX 100,000.",
  },
  {
    id: 2,
    question: "How will my donation be used?",
    answer:
      "Your donation directly supports students through stipends, learning materials, skills training, and mentorship programs. We maintain full transparency with quarterly impact reports.",
  },
  {
    id: 3,
    question: "Can I donate in cryptocurrency?",
    answer:
      "Yes! We accept USDT donations via Binance (BEP20 network). Cryptocurrency donations are processed within 24 hours.",
  },
  {
    id: 4,
    question: "Can I sponsor a specific student?",
    answer:
      "Absolutely! Contact us directly to arrange a personalized sponsorship. You'll receive updates on your sponsored student's progress.",
  },
];
