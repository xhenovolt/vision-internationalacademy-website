/**
 * Mock Data for Contact Page
 * Get in touch with Vision International Nursery and Primary School
 */

export const MOCK_CONTACT_HERO = {
  title: "Contact Us",
  subtitle: "We are here to support you",
  description:
    "Have questions about our school, want to enroll your child, or need assistance? Our team is ready to help. Reach out through any of the channels below and we'll respond within 24 hours.",
  imageUrl: "/vision/Compound2.JPG",
};

export const MOCK_CONTACT_INFO = [
  {
    id: 1,
    type: "email",
    label: "Email",
    value: "info@visioninternational.ac.ug",
    icon: "mail",
    href: "mailto:info@visioninternational.ac.ug",
    description: "Send us an email anytime",
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: 2,
    type: "phone",
    label: "Phone",
    value: "+256 702 123 456",
    icon: "phone",
    href: "tel:+256702123456",
    description: "Call us Mon-Fri 8AM-4PM",
    color: "from-blue-700 to-teal-600",
  },
  {
    id: 3,
    type: "whatsapp",
    label: "WhatsApp",
    value: "+256 750 123 456",
    icon: "message-circle",
    href: "https://wa.me/256750123456",
    description: "Chat with us on WhatsApp",
    color: "from-emerald-600 to-teal-500",
  },
  {
    id: 4,
    type: "address",
    label: "Office",
    value: "Vision International School, Kampala, Uganda",
    icon: "map-pin",
    href: "https://maps.google.com/?q=0.5944175217005182,33.497890538327766",
    description: "Visit our school",
    color: "from-sky-500 to-blue-600",
  },
];

export const MOCK_SOCIAL_LINKS = [
  {
    id: 1,
    name: "Facebook",
    icon: "facebook",
    url: "https://facebook.com/visioninternational",
    color: "#1877F2",
    followers: "3.2K",
  },
  {
    id: 2,
    name: "Instagram",
    icon: "instagram",
    url: "https://instagram.com/visioninternational",
    color: "#E4405F",
    followers: "2.1K",
  },
  {
    id: 3,
    name: "Twitter",
    icon: "twitter",
    url: "https://twitter.com/visionint_ug",
    color: "#1DA1F2",
    followers: "980",
  },
  {
    id: 4,
    name: "YouTube",
    icon: "youtube",
    url: "https://youtube.com/@visioninternational",
    color: "#FF0000",
    followers: "1.2K",
  },
];

export const MOCK_OFFICE_HOURS = [
  { day: "Monday - Friday", hours: "8:00 AM - 4:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 12:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export const MOCK_CONTACT_REASONS = [
  {
    id: 1,
    title: "Admission Inquiry",
    description: "Questions about enrollment and application",
    icon: "help-circle",
  },
  {
    id: 2,
    title: "School Program",
    description: "Information about our programs and curriculum",
    icon: "book-open",
  },
  {
    id: 3,
    title: "Partnership",
    description: "Collaboration and sponsorship opportunities",
    icon: "handshake",
  },
  {
    id: 4,
    title: "Donations",
    description: "Support our school mission",
    icon: "heart",
  },
  {
    id: 5,
    title: "Media & Press",
    description: "Media inquiries and press releases",
    icon: "camera",
  },
  {
    id: 6,
    title: "Volunteer",
    description: "Join our team as a volunteer",
    icon: "users",
  },
];

export const MOCK_MAP_CONFIG = {
  location: "Vision International School, Kampala, Uganda",
  coordinates: {
    lat: 0.5944175217005182,
    lng: 33.497890538327766,
  },
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.5831840345644!2d33.49573961177404!3d0.5944175217005182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc4f5e4f5e4f%3A0x5e4f5e4f5e4f5e4f!2sVision%20International%20School!5e0!3m2!1sen!2sus!4v1706780400000",
};

export const MOCK_CONTACT_CTA = {
  title: "Ready to Make an Impact?",
  description:
    "Whether you're a student, donor, partner, or volunteer, we welcome you to join our mission of empowering Huffaadh across Uganda.",
  primaryButton: {
    text: "Send Message",
    href: "#contact-form",
  },
  secondaryButton: {
    text: "View Programs",
    href: "/programs",
  },
};

export const MOCK_RESPONSE_TIME = {
  email: "24 hours",
  phone: "Same day",
  whatsapp: "2 hours",
  socialMedia: "12 hours",
};

export const MOCK_CONTACT_STATS = [
  {
    label: "Response Time",
    value: "< 24hrs",
    icon: "clock",
  },
  {
    label: "Inquiries Handled",
    value: "500+",
    icon: "message-square",
  },
  {
    label: "Satisfaction Rate",
    value: "98%",
    icon: "smile",
  },
  {
    label: "Languages Supported",
    value: "3",
    icon: "globe",
  },
];
