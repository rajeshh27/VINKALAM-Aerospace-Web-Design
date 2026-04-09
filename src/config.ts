// =============================================================================
// VINKALAM AEROSPACE - Website Configuration
// =============================================================================
// All site content is configured here. Components render nothing when their
// primary config fields are empty strings or empty arrays.
// =============================================================================

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "VINKALAM AEROSPACE | Advanced Drone Intelligence",
  description: "Precision aerial systems for industrial surveying, thermal inspection, search & rescue, and defense applications. Built for the mission.",
  language: "en",
  keywords: "drone, aerospace, UAV, thermal imaging, aerial mapping, powerline inspection, disaster management, surveillance, India",
  ogImage: "/images/hero_orbital_aerial.jpg",
  canonical: "https://vinkalamaerospace.com",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "VINKALAM",
  brandSubname: "AEROSPACE",
  tagline: "Precision from the sky",
  navLinks: [
    { name: "Home", href: "#hero", icon: "Home" },
    { name: "Capabilities", href: "#capabilities", icon: "Rocket" },
    { name: "Systems", href: "#systems", icon: "Plane" },
    { name: "Process", href: "#process", icon: "BookOpen" },
    { name: "Insights", href: "#insights", icon: "Newspaper" },
    { name: "Contact", href: "#contact", icon: "Mail" },
  ],
  ctaButtonText: "Request a Brief",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "VINKALAM",
  brandSubname: "AEROSPACE",
  yearText: "Est. 2026",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "VINKALAM AEROSPACE",
  mainTitle: "PRECISION AERIAL\nSYSTEMS",
  ctaButtonText: "Explore Capabilities",
  ctaTarget: "#capabilities",
  stats: [
    { value: 12000, suffix: "+ km", label: "Surveyed" },
    { value: 8400, suffix: "+", label: "Flights" },
    { value: 99, suffix: "%", label: "Data QC" },
  ],
  decorativeText: "DRONE INTELLIGENCE",
  backgroundImage: "/images/hero_orbital_aerial.jpg",
};

// -----------------------------------------------------------------------------
// Capability Mosaic Config (Wine Showcase adapted)
// -----------------------------------------------------------------------------
export interface Capability {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  image: string;
  description: string;
  features: string[];
}

export interface CapabilityFeature {
  icon: string;
  title: string;
  description: string;
}

export interface CapabilityQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface CapabilityShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  capabilities: Capability[];
  features: CapabilityFeature[];
  quote: CapabilityQuote;
}

export const capabilityShowcaseConfig: CapabilityShowcaseConfig = {
  scriptText: "Our Capabilities",
  subtitle: "END-TO-END DRONE SOLUTIONS",
  mainTitle: "Built for Critical Missions",
  capabilities: [
    {
      id: "mapping",
      name: "Geospatial Capture",
      subtitle: "Precision Mapping",
      category: "MAPPING",
      image: "/images/capability_mapping.jpg",
      description: "Orthophotos, DEMs, and point clouds delivered in 48–72 hours with sub-centimeter accuracy.",
      features: ["2D/3D Mapping", "Orthomosaic", "Topographic Survey"],
    },
    {
      id: "thermal",
      name: "Solar & Grid Inspection",
      subtitle: "Thermal Analysis",
      category: "THERMOGRAPHY",
      image: "/images/capability_thermal.jpg",
      description: "Hotspot detection and predictive maintenance reporting for solar farms and power infrastructure.",
      features: ["Hotspot Detection", "Predictive Maintenance", "Thermal Reporting"],
    },
    {
      id: "sar",
      name: "Search & Rescue",
      subtitle: "Emergency Response",
      category: "SAR",
      image: "/images/capability_sar.jpg",
      description: "Thermal search, supply drops, and real-time coordination feeds for emergency operations.",
      features: ["Thermal Search", "Supply Drops", "Coordination Feeds"],
    },
    {
      id: "defense",
      name: "Perimeter & Patrol",
      subtitle: "Security Operations",
      category: "DEFENSE",
      image: "/images/capability_defense.jpg",
      description: "Long-range ISR with encrypted data links for perimeter security and surveillance.",
      features: ["Long-range ISR", "Encrypted Links", "24/7 Patrol"],
    },
  ],
  features: [
    { icon: "Shield", title: "High Precision", description: "Sub-centimeter accuracy for critical surveys" },
    { icon: "Thermometer", title: "Thermal Imaging", description: "Advanced FLIR sensors for heat detection" },
    { icon: "Clock", title: "Fast Turnaround", description: "48-72 hour delivery standard" },
    { icon: "Sparkles", title: "AI-Powered", description: "Machine learning for automated analysis" },
  ],
  quote: {
    text: "Their thermal surveys cut our inspection time by 60%.",
    attribution: "Energy Ops Lead",
    prefix: "Testimonial",
  },
};

// -----------------------------------------------------------------------------
// Systems Grid Config (Winery Carousel adapted)
// -----------------------------------------------------------------------------
export interface SystemModule {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface SystemsGridConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  modules: SystemModule[];
}

export const systemsGridConfig: SystemsGridConfig = {
  scriptText: "Our Systems",
  subtitle: "MODULAR PLATFORM ARCHITECTURE",
  mainTitle: "Integrated Technology Stack",
  locationTag: "Pondicherry, India",
  modules: [
    {
      id: "airframe",
      name: "Endurance Airframe",
      category: "UAV PLATFORM",
      image: "/images/systems_airframe.jpg",
      description: "Modular payload bay, all-weather sealing, and 90-minute flight endurance.",
      specs: [
        { label: "Flight Time", value: "90 min" },
        { label: "Range", value: "15 km" },
        { label: "Wind Resistance", value: "12 m/s" },
      ],
    },
    {
      id: "payload",
      name: "Multi-Sensor Gimbal",
      category: "PAYLOAD",
      image: "/images/systems_payload.jpg",
      description: "4K EO + thermal + laser range finder in a stabilized 3-axis mount.",
      specs: [
        { label: "EO Resolution", value: "4K" },
        { label: "Thermal", value: "640p" },
        { label: "Zoom", value: "30x" },
      ],
    },
    {
      id: "comms",
      name: "Secure Comms",
      category: "DATA LINK",
      image: "/images/systems_comms.jpg",
      description: "AES-256 encrypted video and telemetry with redundant links.",
      specs: [
        { label: "Encryption", value: "AES-256" },
        { label: "Range", value: "15 km" },
        { label: "Latency", value: "<100ms" },
      ],
    },
    {
      id: "software",
      name: "Mission Control",
      category: "SOFTWARE",
      image: "/images/systems_software.jpg",
      description: "Waypoints, geofencing, and real-time analytics dashboard.",
      specs: [
        { label: "Waypoints", value: "Unlimited" },
        { label: "Geofencing", value: "3D" },
        { label: "Analytics", value: "Real-time" },
      ],
    },
  ],
};

// -----------------------------------------------------------------------------
// Process Timeline Config (Museum adapted)
// -----------------------------------------------------------------------------
export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProcessConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  steps: ProcessStep[];
  ctaButtonText: string;
  quote: { prefix: string; text: string; attribution: string };
}

export const processConfig: ProcessConfig = {
  scriptText: "Our Process",
  subtitle: "HOW WE DEPLOY",
  mainTitle: "From Clearance to Deliverables",
  introText: "We keep the process predictable, compliant, and secure—from initial scope to final data delivery.",
  steps: [
    { step: "01", title: "Scope", description: "Define airspace, objectives, and regulatory compliance requirements." },
    { step: "02", title: "Plan", description: "Flight paths, risk mitigations, and backup protocols established." },
    { step: "03", title: "Execute", description: "Pilot-led capture with real-time quality control and monitoring." },
    { step: "04", title: "Deliver", description: "Maps, reports, and raw data exports in your preferred format." },
  ],
  ctaButtonText: "Start a Project",
  quote: {
    prefix: "Our Promise",
    text: "Every mission is executed with precision, safety, and complete regulatory compliance.",
    attribution: "Vinkalam Aerospace Team",
  },
};

// -----------------------------------------------------------------------------
// Insights / Data Analytics Config (News adapted)
// -----------------------------------------------------------------------------
export interface InsightArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface InsightConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: InsightArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  statsScriptText: string;
  statsSubtitle: string;
  statsTitle: string;
  stats: { value: string; label: string }[];
  statsQuote: { prefix: string; text: string; attribution: string };
  statsImage: string;
}

export const insightsConfig: InsightConfig = {
  scriptText: "Insights",
  subtitle: "INDUSTRY UPDATES",
  mainTitle: "News & Perspectives",
  viewAllText: "View all articles",
  readMoreText: "Read more",
  articles: [
    {
      id: 1,
      image: "/images/data_analytics.jpg",
      title: "The Future of Drone Surveying in Infrastructure",
      excerpt: "How AI-powered analytics are transforming the way we monitor critical infrastructure.",
      date: "March 2026",
      category: "Technology",
    },
    {
      id: 2,
      image: "/images/capability_thermal.jpg",
      title: "Thermal Imaging for Predictive Maintenance",
      excerpt: "Early detection of equipment failures through advanced thermal analysis.",
      date: "February 2026",
      category: "Applications",
    },
    {
      id: 3,
      image: "/images/fleet_airframe.jpg",
      title: "New UAV Regulations in India",
      excerpt: "Understanding the latest DGCA guidelines for commercial drone operations.",
      date: "January 2026",
      category: "Regulatory",
    },
    {
      id: 4,
      image: "/images/capability_sar.jpg",
      title: "Drones in Disaster Response",
      excerpt: "How unmanned systems are revolutionizing search and rescue operations.",
      date: "December 2025",
      category: "Emergency",
    },
  ],
  testimonialsScriptText: "Testimonials",
  testimonialsSubtitle: "CLIENT FEEDBACK",
  testimonialsMainTitle: "Trusted by Industry Leaders",
  testimonials: [
    {
      name: "Rajesh Kumar",
      role: "Energy Ops Lead",
      text: "Their thermal surveys cut our inspection time by 60%. The data quality is exceptional.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Infrastructure PM",
      text: "Reliable data, clear reports, and fast turnaround. Vinkalam delivers every time.",
      rating: 5,
    },
    {
      name: "Arun Nair",
      role: "Security Director",
      text: "Professional team with deep technical expertise. Our perimeter monitoring is now seamless.",
      rating: 5,
    },
  ],
  statsScriptText: "By the Numbers",
  statsSubtitle: "OUR IMPACT",
  statsTitle: "Proven Results",
  stats: [
    { value: "12,000+", label: "Kilometers Surveyed" },
    { value: "8,400+", label: "Successful Flights" },
    { value: "99.4%", label: "Data QC Pass Rate" },
    { value: "48h", label: "Average Delivery" },
  ],
  statsQuote: {
    prefix: "Our Commitment",
    text: "Precision, safety, and innovation in every mission we undertake.",
    attribution: "Vinkalam Aerospace",
  },
  statsImage: "/images/fleet_detail.jpg",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  organizationLabel: string;
  organizationPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Contact",
  subtitle: "GET IN TOUCH",
  mainTitle: "Ready to Deploy?",
  introText: "Tell us about your mission. We'll reply within one business day with a tailored solution.",
  contactInfoTitle: "Contact Information",
  contactInfo: [
    {
      icon: "Mail",
      label: "Email",
      value: "vinakalamaerospace@gmail.com",
      subtext: "Primary contact",
    },
    {
      icon: "Phone",
      label: "Phone",
      value: "+91 9789595081",
      subtext: "Mon-Sat, 9AM-6PM IST",
    },
    {
      icon: "MapPin",
      label: "Address",
      value: "Pondicherry, India",
      subtext: "605007",
    },
  ],
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your full name",
    emailLabel: "Email",
    emailPlaceholder: "your@email.com",
    phoneLabel: "Phone",
    phonePlaceholder: "+91 ...",
    organizationLabel: "Organization",
    organizationPlaceholder: "Company or agency name",
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your project requirements...",
    submitText: "Send Inquiry",
    submittingText: "Sending...",
    successMessage: "Thank you! We'll be in touch within 24 hours.",
    errorMessage: "Something went wrong. Please try again.",
  },
  privacyNotice: "By submitting this form, you agree to our privacy policy. We never share your information.",
  formEndpoint: "https://formspree.io/f/YOUR_CONTACT_FORM_ID", // Replace with your Formspree ID
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "VINKALAM",
  tagline: "AEROSPACE",
  description: "Precision aerial systems for industrial, defense, and emergency applications. Built for the mission.",
  socialLinks: [
    { icon: "Linkedin", label: "LinkedIn", href: "https://linkedin.com/company/vinkalam-aerospace" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com/vinkalamaerospace" },
    { icon: "Youtube", label: "YouTube", href: "https://youtube.com/@vinkalamaerospace" },
  ],
  linkGroups: [
    {
      title: "Capabilities",
      links: [
        { name: "Aerial Mapping", href: "#capabilities" },
        { name: "Thermal Inspection", href: "#capabilities" },
        { name: "Search & Rescue", href: "#capabilities" },
        { name: "Perimeter Patrol", href: "#capabilities" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Our Systems", href: "#systems" },
        { name: "Our Process", href: "#process" },
        { name: "Careers", href: "#" },
        { name: "Contact", href: "#contact" },
      ],
    },
  ],
  contactItems: [
    { icon: "Mail", text: "vinakalamaerospace@gmail.com" },
    { icon: "Phone", text: "+91 9789595081" },
    { icon: "MapPin", text: "Pondicherry, India" },
  ],
  newsletterLabel: "Subscribe to updates",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thank you for subscribing!",
  newsletterErrorText: "Something went wrong. Please try again.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_NEWSLETTER_ID", // Replace with your Formspree ID
  copyrightText: "© 2026 Vinkalam Aerospace (OPC) Private Limited. All rights reserved.",
  legalLinks: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  icpText: "CIN: U30300PY2026OPC009613",
  backToTopText: "Back to top",
  ageVerificationText: "",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Back to top",
};

// -----------------------------------------------------------------------------
// Company Info (for About section)
// -----------------------------------------------------------------------------
export interface CompanyInfo {
  name: string;
  incorporationDate: string;
  cin: string;
  status: string;
  entityType: string;
  director: string;
  authorizedCapital: string;
  paidUpCapital: string;
  address: string;
  email: string;
  alternateEmail: string;
  phone: string;
  alternatePhone: string;
}

export const companyInfo: CompanyInfo = {
  name: "VINKALAM AEROSPACE (OPC) PRIVATE LIMITED",
  incorporationDate: "January 28, 2026",
  cin: "U30300PY2026OPC009613",
  status: "Active",
  entityType: "Private Limited Company",
  director: "Pravin Puthupattan",
  authorizedCapital: "₹5,00,000",
  paidUpCapital: "₹1,00,000",
  address: "P NO.10, GOVT HIGH SCL RD, MUTHU KUMARAN NAGAR, Pooranankuppam, Pondicherry, India – 605007",
  email: "vinakalamaerospace@gmail.com",
  alternateEmail: "ppravin1405@gmail.com",
  phone: "+91 9789595081",
  alternatePhone: "+91 9487584102",
};
