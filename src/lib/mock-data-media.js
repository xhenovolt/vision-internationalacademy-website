/**
 * Mock Data for Media Page
 * Stories, photos, and videos of Vision International Nursery and Primary School
 */

export const MOCK_MEDIA_HERO = {
  title: "School Media & Gallery",
  subtitle: "Stories, Photos, and Videos of our Learners",
  description:
    "Explore the inspiring journey of our Vision International community through captivating images and videos that showcase learning, achievements, and memorable moments.",
  imageUrl: "/vision/Compound1.JPG",
};

export const MOCK_MEDIA_GALLERY = [
  {
    id: 1,
    type: "photo",
    title: "Campus Compound - Main Building",
    description: "View of Vision International's main campus compound with modern facilities",
    imageUrl: "/vision/Compound1.JPG",
    category: "Campus",
    date: "2025-11-15",
  },
  {
    id: 2,
    type: "photo",
    title: "School Facilities & Infrastructure",
    description: "Showcasing our modern classrooms, sports facilities, and learning spaces",
    imageUrl: "/vision/Compound2.JPG",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Infrastructure",
    date: "2025-11-28",
    featured: true,
  },
  {
    id: 3,
    type: "photo",
    title: "Campus Environment",
    description: "Safe, secure, and nurturing school environment for our learners",
    imageUrl: "/vision/Compound3.JPG",
    category: "Campus",
    date: "2025-11-10",
  },
  {
    id: 4,
    type: "photo",
    title: "School Transport - Vehicle 1",
    description: "Dedicated school transport ensuring safe and reliable student commute",
    imageUrl: "/vision/1transpport.JPG",
    category: "School Services",
    date: "2025-10-25",
  },
  {
    id: 5,
    type: "photo",
    title: "School Transport - Fleet",
    description: "Modern vehicles providing safe transportation for our students",
    imageUrl: "/vision/2transpport.JPG",
    category: "School Services",
    date: "2025-10-15",
  },
  {
    id: 6,
    type: "photo",
    title: "Student Commute - Safety First",
    description: "Professional transport service with trained drivers ensuring learner safety",
    imageUrl: "/vision/3transpport.JPG",
    category: "School Services",
    date: "2025-10-05",
  },
  {
    id: 7,
    type: "photo",
    title: "School Transport Service",
    description: "Reliable and comfortable transportation to and from school",
    imageUrl: "/vision/4transpport.JPG",
    category: "School Services",
    date: "2025-09-20",
  },
  {
    id: 8,
    type: "photo",
    title: "Daily Transportation",
    description: "Modern buses equipped for student comfort and safety during commute",
    imageUrl: "/vision/5transpport.JPG",
    category: "School Services",
    date: "2025-09-10",
  },
];

export const MOCK_FEATURED_STORY = {
  id: 2,
  title: "Year End Prize Giving 2025",
  description:
    "On December 20, 2025, Vision International celebrated the academic and co-curricular achievements of all our learners. This memorable ceremony honored students who excelled in academics, sports, arts, character development, and leadership.",
  fullDescription:
    "Our Year End Prize Giving is more than just an awards ceremony - it's a celebration of holistic development. We recognize not only academic excellence but also character, discipline, leadership, Islamic values integration, and personal growth. This year, over 200 learners received recognition for their achievements. From young achievers in Nursery to primary school leaders, every child's effort was celebrated. The event brought together students, parents, teachers, and staff in a joyful commemoration of learning, growth, and community.",
  imageUrl: "/vision/Compound1.JPG",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  date: "2025-11-28",
  category: "Events",
  stats: [
    { label: "Learners Recognized", value: "200+" },
    { label: "Award Categories", value: "20" },
    { label: "Family Attendees", value: "500+" },
    { label: "Staff & Teachers", value: "50+" },
  ],
};

export const MOCK_MEDIA_CATEGORIES = [
  { name: "All", value: "all" },
  { name: "Photos", value: "photo" },
  { name: "Videos", value: "video" },
];

export const MOCK_MEDIA_CTA = {
  title: "Share Your Vision International Story",
  description: "Have a photo or story from school? We'd love to feature your Vision International moments.",
  primaryButton: {
    text: "Submit Media",
    href: "/contact",
  },
  secondaryButton: {
    text: "Schedule a Visit",
    href: "/contact",
  },
};

export const MOCK_MEDIA_STATS = [
  { label: "Photos", value: "300+", icon: "image" },
  { label: "Videos", value: "30+", icon: "video" },
  { label: "Stories", value: "50+", icon: "book-open" },
  { label: "Followers", value: "5K+", icon: "users" },
];
