/**
 * Mock Data for Vision International Nursery and Primary School Homepage
 * This data will be replaced with real CMS/Database data in future versions
 */

export const MOCK_HERO_DATA = {
  title: "Vision International Nursery and Primary School",
  subtitle: "Education, Discipline, and Excellence - Where Every Learner Thrives",
  description: "Vision International Nursery and Primary School is a primary school established to educate the Ugandan community and raise academic and moral standards. The school is built on strong values, disciplined learning, and holistic development of every learner.",
  imageUrl: "/vision/Compound1.JPG",
  ctaPrimary: {
    text: "Apply Now",
    href: "/contact",
  },
  ctaSecondary: {
    text: "Learn More",
    href: "/about",
  },
};

export const MOCK_ABOUT_DATA = {
  mission: {
    title: "Our Mission",
    description: "To provide quality education that raises academic and moral standards while developing every learner holistically - intellectually, spiritually, morally, and physically.",
    icon: "target",
  },
  vision: {
    title: "Our Vision",
    description: "To be a leading educational institution in Uganda known for producing disciplined, morally upright, and academically excellent learners who contribute positively to society.",
    icon: "eye",
  },
  whoWeAre: {
    title: "Who We Are",
    description: "Vision International Nursery and Primary School is established to educate the Ugandan community with a strong commitment to discipline, academic excellence, and holistic development. We integrate modern education with Islamic values and community engagement.",
    icon: "users",
  },
  whyWeExist: {
    title: "Our Values",
    description: "Learners at Vision International Nursery and Primary School are well nurtured in discipline, character, leadership, and academic excellence. The school prioritizes both intellectual and moral development, ensuring every child reaches their full potential.",
    icon: "heart",
  },
};

export const MOCK_PROGRAMS_DATA = [
  {
    id: 1,
    title: "Academics",
    description: "Comprehensive curriculum covering all core subjects with emphasis on critical thinking and practical application.",
    icon: "book-open",
    features: [
      "World-class curriculum",
      "Qualified and dedicated teachers",
      "Interactive learning methods",
      "Regular assessments",
    ],
    frequency: "Daily",
    mode: "In-person",
    participants: "200+ Students",
    imageUrl: "/vision/Compound1.JPG",
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: 2,
    title: "Islamic Studies",
    description: "Integrated Islamic education ensuring learners grow with strong moral values, spiritual discipline, and respect for their faith and community.",
    icon: "heart",
    features: [
      "Qur'an recitation",
      "Islamic values & ethics",
      "Character development",
      "Community service",
    ],
    frequency: "Regular",
    mode: "In-person",
    participants: "200+ Students",
    imageUrl: "/vision/Compound2.JPG",
    color: "from-blue-700 to-teal-600",
  },
  {
    id: 3,
    title: "Co-Curricular Activities",
    description: "Sports, arts, music, and other activities that develop talents, confidence, and leadership skills.",
    icon: "star",
    features: [
      "Sports programs",
      "Arts and music",
      "Drama and debate",
      "Leadership clubs",
    ],
    frequency: "Weekly",
    mode: "In-person",
    participants: "All Students",
    imageUrl: "/vision/Compound3.JPG",
    color: "from-sky-500 to-blue-600",
  },
  {
    id: 4,
    title: "Infrastructure & Facilities",
    description: "Modern classrooms, well-ventilated learning spaces, secure premises, and functional learning facilities supporting both academic and personal growth.",
    icon: "briefcase",
    features: [
      "Modern classrooms",
      "Science labs",
      "Computer labs",
      "Sports facilities",
    ],
    frequency: "Ongoing",
    mode: "Campus-based",
    participants: "All Students",
    imageUrl: "/vision/Compound2.JPG",
    color: "from-blue-500 to-sky-400",
    featured: true,
  },
];

export const MOCK_STATS = [
  {
    value: "200+",
    label: "Students",
    icon: "users",
  },
  {
    value: "15+",
    label: "Experienced Teachers",
    icon: "user-check",
  },
  {
    value: "10+",
    label: "Years of Excellence",
    icon: "award",
  },
  {
    value: "100%",
    label: "Holistic Development",
    icon: "heart",
  },
];
