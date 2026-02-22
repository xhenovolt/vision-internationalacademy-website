/**
 * Mock Data for Programs Page
 * All content is placeholder - will be replaced by backend API
 */

export const MOCK_PROGRAMS_HERO = {
  title: "Our Programs & Curriculum",
  subtitle: "Education, Discipline, Excellence - Holistic Development for Every Learner",
  description:
    "Vision International Nursery and Primary School offers comprehensive programs designed to develop every learner academically, morally, spiritually, and physically.",
  imageUrl:
    "/vision/Compound2.JPG",
};

export const MOCK_PROGRAMS_LIST = [
  {
    id: "program-1",
    title: "Academic Excellence Program",
    shortDescription:
      "World-class curriculum covering all core subjects with emphasis on critical thinking and practical application.",
    fullDescription:
      "Our comprehensive academic program combines traditional subjects with modern teaching methodologies. Led by qualified teachers, we ensure that every learner develops strong foundational skills in Mathematics, English, Sciences, and Social Studies.",
    icon: "book-open",
    category: "Academics",
    duration: "Full Year",
    frequency: "Daily Classes",
    mode: "In-person",
    participants: "200+ Students",
    imageUrl:
      "/vision/Compound1.JPG",
    color: "from-blue-600 to-cyan-500",
    benefits: [
      "Rigorous curriculum aligned with national standards",
      "Interactive and experiential learning methods",
      "Regular assessments and progress tracking",
      "Individual support for each learner",
      "Access to modern learning resources",
    ],
    requirements: [
      "Age-appropriate grade level",
      "Complete admission process",
      "Regular attendance",
    ],
    featured: false,
  },
  {
    id: "program-2",
    title: "Islamic Studies Integration",
    shortDescription:
      "Integrated Islamic education ensuring learners grow with strong moral values, spiritual discipline, and respect for their faith and community.",
    fullDescription:
      "Vision International Nursery and Primary School integrates Islamic studies into its curriculum, ensuring learners grow with strong moral values, spiritual discipline, and respect for their faith and community. Our Islamic program includes Qur'an recitation, Islamic ethics, and character development.",
    icon: "heart",
    category: "Spiritual Development",
    duration: "Full Year",
    frequency: "Regular Sessions",
    mode: "In-person",
    participants: "200+ Students",
    imageUrl:
      "/vision/Compound2.JPG",
    color: "from-blue-700 to-teal-600",
    benefits: [
      "Qur'an recitation and memorization foundation",
      "Islamic values and ethics integration",
      "Strong character and moral development",
      "Respect for faith and community",
      "Spiritual guidance and mentorship",
    ],
    requirements: [
      "Respect for Islamic teachings",
      "Participation in religious activities",
      "Commitment to character development",
    ],
    featured: true,
  },
  {
    id: "program-3",
    title: "Co-Curricular Activities",
    shortDescription:
      "Sports, arts, music, and other activities that develop talents, confidence, and leadership skills.",
    fullDescription:
      "We believe in developing the whole child. Our co-curricular programs include sports, arts, music, debate, and leadership clubs. These activities help learners discover their talents, build confidence, and develop social skills.",
    icon: "star",
    category: "Character Development",
    duration: "Full Year",
    frequency: "Weekly",
    mode: "In-person",
    participants: "All Students",
    imageUrl:
      "/vision/Compound3.JPG",
    color: "from-sky-500 to-blue-600",
    benefits: [
      "Athletic development and team sports",
      "Creative expression through arts and music",
      "Leadership and public speaking skills",
      "Confidence building",
      "Social interaction and friendship",
    ],
    requirements: [
      "Regular participation",
      "Team player mentality",
      "Commitment to activities",
    ],
    featured: false,
  },
  {
    id: "program-4",
    title: "Infrastructure & Modern Facilities",
    shortDescription:
      "Modern classrooms, well-ventilated learning spaces, secure premises, and functional learning facilities supporting both academic and personal growth.",
    fullDescription:
      "The school boasts modern classrooms, well-ventilated learning spaces, secure premises, functional learning facilities, and a nurturing environment that supports both academic and personal growth of every learner. Our state-of-the-art facilities include science labs, computer labs, library, and sports grounds.",
    icon: "briefcase",
    category: "Facilities",
    duration: "Ongoing",
    frequency: "Daily Use",
    mode: "Campus-based",
    participants: "All Students",
    imageUrl:
      "/vision/1transpport.JPG",
    color: "from-blue-500 to-sky-400",
    benefits: [
      "Modern, safe learning environment",
      "Well-equipped classrooms and labs",
      "Technology-enabled learning",
      "Secure campus with security measures",
      "Adequate sports and recreational facilities",
    ],
    requirements: [
      "Respect for school property",
      "Following safety guidelines",
      "Proper use of facilities",
    ],
    featured: true,
  },
  {
    id: "program-5",
    title: "Learner Nurturing & Discipline",
    shortDescription:
      "Structured discipline and support program ensuring learners develop character, respect, and personal responsibility.",
    fullDescription:
      "Learners at Vision International Nursery and Primary School are well nurtured in discipline, character, leadership, and academic excellence. The school prioritizes both intellectual and moral development through mentoring, counseling, and character education.",
    icon: "users",
    category: "Student Support",
    duration: "Full Year",
    frequency: "Ongoing",
    mode: "In-person",
    participants: "All Students",
    imageUrl:
      "/vision/2transpport.JPG",
    color: "from-indigo-600 to-blue-600",
    benefits: [
      "Mentoring and counseling support",
      "Character development programs",
      "Leadership training",
      "Personal growth guidance",
      "Positive behavioral reinforcement",
    ],
    requirements: [
      "Willingness to grow and develop",
      "Respect for school values",
      "Engagement with mentorship",
    ],
    featured: false,
  },
  {
    id: "program-6",
    title: "Parent-School Engagement",
    shortDescription:
      "Regular communication and collaboration with parents to ensure holistic support for learner development.",
    fullDescription:
      "We believe that education is a partnership between school and parents. We maintain regular communication through meetings, progress reports, and collaborative activities. Parent involvement is crucial to our learners' success.",
    icon: "heart",
    category: "Community",
    duration: "Full Year",
    frequency: "Regular",
    mode: "Hybrid",
    participants: "All Families",
    imageUrl:
      "/vision/3transpport.JPG",
    color: "from-emerald-600 to-teal-500",
    benefits: [
      "Regular progress updates",
      "Parent-teacher conferences",
      "School events and celebrations",
      "Collaborative problem-solving",
      "Shared responsibility for learner success",
    ],
    requirements: [
      "Active participation",
      "Regular communication",
      "Support for school initiatives",
    ],
    featured: false,
  },
];

export const MOCK_TESTIMONIALS = [
  {
    id: "testimonial-1",
    name: "Mrs. Norah Nakato",
    role: "Parent of Year 4 Student",
    program: "Overall School Experience",
    quote:
      "Vision International School has transformed my child's academic performance and character. The integration of Islamic values with quality education is exactly what we were looking for. Highly recommended!",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    rating: 5,
  },
  {
    id: "testimonial-2",
    name: "Mr. Rajab Ssali",
    role: "Parent of Year 2 Student",
    program: "Discipline & Character Development",
    quote:
      "My son has become more disciplined and respectful since joining Vision International. The school's values-based approach combined with quality education gives me confidence in his future.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    rating: 5,
  },
  {
    id: "testimonial-3",
    name: "Miss Amina Hassan",
    role: "Former Student (Now University)",
    program: "Academic Excellence",
    quote:
      "Vision International gave me an excellent foundation that prepared me for university. The holistic education approach, combining academics with Islamic values and character development, shaped me into the person I am today.",
    imageUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    rating: 5,
  },
  {
    id: "testimonial-4",
    name: "Mr. Hassan Kabenge",
    role: "Parent of Year 5 Student",
    program: "Infrastructure & Facilities",
    quote:
      "The modern facilities at Vision International are impressive. My daughter feels safe, inspired, and motivated to learn in such a well-equipped environment. Great investment in education!",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    rating: 5,
  },
  {
    id: "testimonial-5",
    name: "Ms. Zainab Kafuka",
    role: "Parent of Nursery Student",
    program: "Early Childhood Development",
    quote:
      "As a parent, I appreciate how Vision International balances play-based learning with early academic foundation. The teachers are caring, the environment is safe, and my child loves coming to school!",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop",
    rating: 5,
  },
];

export const MOCK_PROGRAMS_CTA = {
  title: "Enroll Your Child Today",
  description:
    "Join the Vision International Nursery and Primary School family. Give your child the gift of quality education, discipline, and character development.",
  primaryButton: {
    text: "Apply Now",
    href: "/contact",
  },
  secondaryButton: {
    text: "Schedule a Visit",
    href: "/contact",
  },
};

export const MOCK_PROGRAM_STATS = [
  { value: "6", label: "Core Programs", icon: "layers" },
  { value: "200+", label: "Happy Students", icon: "users" },
  { value: "98%", label: "Parent Satisfaction", icon: "smile" },
  { value: "15+", label: "Qualified Teachers", icon: "award" },
];
