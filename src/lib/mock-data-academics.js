/**
 * Mock Data for Academics Page
 * School Performance, Exam Results, and Academic Excellence
 */

export const MOCK_ACADEMICS_HERO = {
  title: "Academic Excellence",
  subtitle: "Nurturing minds, building futures",
  description:
    "At Vision International, we are committed to providing world-class education with strong Islamic values. Our consistent performance in national examinations demonstrates our dedication to academic excellence and holistic learner development.",
  imageUrl: "/vision/Compound1.JPG",
};

export const MOCK_ACADEMIC_STATS = [
  {
    label: "PLE Pass Rate",
    value: "94%",
    icon: "trending-up",
    description: "Students achieving Division 1",
  },
  {
    label: "Avg Score",
    value: "8.2/10",
    icon: "star",
    description: "Average performance",
  },
  {
    label: "Distinction Rate",
    value: "68%",
    icon: "award",
    description: "Students with distinctions",
  },
  {
    label: "Years Excellence",
    value: "5+",
    icon: "calendar",
    description: "Consecutive top performers",
  },
];

export const MOCK_PLE_PERFORMANCE = {
  title: "Primary Leaving Examination (PLE) Results",
  description: "Five-year performance trend showing consistent academic excellence",
  years: [
    {
      year: "2020",
      studentsTaken: 42,
      division1: 38,
      division2: 4,
      division3: 0,
      division4: 0,
      passPercentage: 100,
      averageScore: 7.8,
      topScore: 9.2,
      subjects: {
        english: 8.1,
        mathematics: 7.9,
        science: 8.3,
        socialStudies: 7.6,
        islamic: 8.5,
      },
    },
    {
      year: "2021",
      studentsTaken: 48,
      division1: 45,
      division2: 3,
      division3: 0,
      division4: 0,
      passPercentage: 100,
      averageScore: 8.0,
      topScore: 9.4,
      subjects: {
        english: 8.2,
        mathematics: 8.1,
        science: 8.4,
        socialStudies: 7.8,
        islamic: 8.6,
      },
    },
    {
      year: "2022",
      studentsTaken: 52,
      division1: 49,
      division2: 3,
      division3: 0,
      division4: 0,
      passPercentage: 100,
      averageScore: 8.2,
      topScore: 9.5,
      subjects: {
        english: 8.3,
        mathematics: 8.2,
        science: 8.5,
        socialStudies: 8.0,
        islamic: 8.7,
      },
    },
    {
      year: "2023",
      studentsTaken: 55,
      division1: 52,
      division2: 3,
      division3: 0,
      division4: 0,
      passPercentage: 100,
      averageScore: 8.3,
      topScore: 9.6,
      subjects: {
        english: 8.4,
        mathematics: 8.3,
        science: 8.6,
        socialStudies: 8.1,
        islamic: 8.8,
      },
    },
    {
      year: "2024",
      studentsTaken: 58,
      division1: 55,
      division2: 3,
      division3: 0,
      division4: 0,
      passPercentage: 100,
      averageScore: 8.4,
      topScore: 9.7,
      subjects: {
        english: 8.5,
        mathematics: 8.4,
        science: 8.7,
        socialStudies: 8.2,
        islamic: 8.9,
      },
    },
  ],
};

export const MOCK_ULEEE_PERFORMANCE = {
  title: "Uganda Lower Elementary Examination (ULEEE) Results",
  description: "Performance of our intermediate students",
  years: [
    {
      year: "2022",
      studentsTaken: 35,
      excellentPerformance: 28,
      goodPerformance: 7,
      passPercentage: 100,
      averageScore: 7.9,
      subjects: {
        english: 8.0,
        mathematics: 7.8,
        science: 8.1,
        socialStudies: 7.7,
        islamic: 8.4,
      },
    },
    {
      year: "2023",
      studentsTaken: 40,
      excellentPerformance: 33,
      goodPerformance: 7,
      passPercentage: 100,
      averageScore: 8.1,
      subjects: {
        english: 8.2,
        mathematics: 8.0,
        science: 8.3,
        socialStudies: 7.9,
        islamic: 8.6,
      },
    },
    {
      year: "2024",
      studentsTaken: 45,
      excellentPerformance: 38,
      goodPerformance: 7,
      passPercentage: 100,
      averageScore: 8.2,
      subjects: {
        english: 8.3,
        mathematics: 8.1,
        science: 8.4,
        socialStudies: 8.0,
        islamic: 8.7,
      },
    },
  ],
};

export const MOCK_ACADEMIC_ACHIEVEMENTS = [
  {
    id: 1,
    title: "National Debate Champions",
    year: "2024",
    description: "Vision International won the National Schools Debate Championship in the junior category",
    icon: "mic",
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: 2,
    title: "Science Olympiad Medalists",
    year: "2024",
    description: "Our students secured 3 gold medals in the National Science Olympiad",
    icon: "star",
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: 3,
    title: "Best Islamic Studies Project",
    year: "2023",
    description: "Recognized for outstanding Islamic studies curriculum and student projects",
    icon: "award",
    color: "from-emerald-600 to-teal-500",
  },
  {
    id: 4,
    title: "Environmental Leadership Award",
    year: "2024",
    description: "School recognized for outstanding environmental conservation and sustainability initiatives",
    icon: "heart",
    color: "from-green-600 to-emerald-500",
  },
  {
    id: 5,
    title: "ICT Innovation Excellence",
    year: "2023",
    description: "Students' coding project selected for international STEM showcase",
    icon: "laptop",
    color: "from-purple-600 to-pink-500",
  },
  {
    id: 6,
    title: "Cultural Performance Excellence",
    year: "2024",
    description: "Dance and music ensemble awarded Best Overall Cultural Performance",
    icon: "music",
    color: "from-rose-600 to-pink-500",
  },
];

export const MOCK_CURRICULUM_HIGHLIGHTS = [
  {
    id: 1,
    title: "Integrated Islamic Curriculum",
    description:
      "Islam is integrated across all subjects, not taught in isolation. Students learn Islamic values through science, history, literature, and environmental studies.",
    icon: "book-open",
    features: [
      "Quranic studies and memorization",
      "Islamic history and civilization",
      "Islamic ethics in modern world",
      "Quran-based life lessons",
    ],
  },
  {
    id: 2,
    title: "STEM Excellence Program",
    description:
      "Our Science, Technology, Engineering, and Mathematics programs prepare students for future innovation and problem-solving.",
    icon: "beaker",
    features: [
      "Advanced laboratory facilities",
      "Coding and robotics club",
      "Mathematics competitions",
      "Science research projects",
    ],
  },
  {
    id: 3,
    title: "Multilingual Education",
    description:
      "Students develop proficiency in English, Arabic, and Local languages, enhancing cognitive development and cultural understanding.",
    icon: "globe",
    features: [
      "English language excellence",
      "Arabic language immersion",
      "Local language literacy",
      "Translation workshops",
    ],
  },
  {
    id: 4,
    title: "Arts & Culture Development",
    description:
      "We nurture creativity through music, dance, drama, and visual arts, complementing academic excellence.",
    icon: "palette",
    features: [
      "Music and drama programs",
      "Cultural performances",
      "Art exhibitions",
      "Creative writing workshops",
    ],
  },
  {
    id: 5,
    title: "Sports & Physical Education",
    description: "Comprehensive sports programs develop teamwork, discipline, and physical fitness.",
    icon: "trophy",
    features: [
      "Football and netball teams",
      "Athletics program",
      "Swimming lessons",
      "Inter-school competitions",
    ],
  },
  {
    id: 6,
    title: "Leadership & Character Development",
    description:
      "Through prefect systems, student councils, and mentorship programs, we develop future leaders with strong moral character.",
    icon: "users",
    features: [
      "Student leadership council",
      "Prefect system",
      "Peer mentoring",
      "Character education",
    ],
  },
];

export const MOCK_FACULTY_HIGHLIGHTS = [
  {
    id: 1,
    qualification: "Masters Degrees",
    count: 8,
    percentage: 53,
    icon: "award",
  },
  {
    id: 2,
    qualification: "Bachelor Degrees",
    count: 7,
    percentage: 47,
    icon: "book-open",
  },
];

export const MOCK_ACADEMICS_CTA = {
  title: "Discover Our Academic Excellence",
  description:
    "Join a community committed to developing well-rounded learners with academic excellence, strong Islamic values, and character development.",
  buttonText: "Enroll Now",
  buttonLink: "/contact",
};
