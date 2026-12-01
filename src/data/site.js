// All site content lives here — edit this file to update text, prices, projects and links.

export const contact = {
  name: "Prateek G Ballari",
  shortName: "Prateek",
  role: "Freelance Web Developer",
  location: "Bengaluru, India",
  email: "prateekgb2004@gmail.com",
  phone: "+91 88614 37069",
  phoneRaw: "918861437069",
  linkedin: "https://www.linkedin.com/in/prateek-g-ballari-90436330b/",
  github: "https://github.com/prateekgb123",
  leetcode: "https://leetcode.com/u/prateekgb123/",
  cv: "https://drive.google.com/file/d/1eo48DST0q9aXEli_6SkUZB9T29NtkzEE/view?usp=sharing",
};

export const whatsappLink = (text = "Hi Prateek, I'd like to discuss a website project.") =>
  `https://wa.me/${contact.phoneRaw}?text=${encodeURIComponent(text)}`;

export const stats = [
  { value: "15+", label: "Projects built" },
  { value: "10", label: "Live websites & apps" },
  { value: "3", label: "Industry internships" },
  { value: "100%", label: "Mobile responsive" },
];

export const techMarquee = [
  "React", "Next.js", "Node.js", "Express", "MongoDB", "MySQL", "Tailwind CSS",
  "FastAPI", "REST APIs", "Razorpay", "Socket.IO", "LangChain", "Gemini API", "Docker", "Git",
];

export const services = [
  {
    icon: "business",
    title: "Business Websites",
    short: "Company & shop websites",
    desc: "A professional online presence for your company — services, gallery, testimonials, contact & enquiry forms.",
    ideal: "Builders, clinics, shops, consultants, local businesses",
  },
  {
    icon: "shop",
    title: "E-commerce Stores",
    short: "Online stores with payments",
    desc: "Sell online with product listings, search & filters, cart, secure checkout and Razorpay payments.",
    ideal: "Retailers, D2C brands, home businesses",
  },
  {
    icon: "landing",
    title: "Landing Pages",
    short: "Pages for launches & ads",
    desc: "Focused, fast-loading single pages built to turn visitors into leads for launches, ads and events.",
    ideal: "Product launches, campaigns, events",
  },
  {
    icon: "app",
    title: "Custom Web Apps",
    short: "Dashboards, portals & tools",
    desc: "Dashboards, booking systems, portals and admin panels with login, database and APIs — built end to end.",
    ideal: "Startups, internal tools, SaaS ideas",
  },
  {
    icon: "ai",
    title: "AI Integration",
    short: "Chatbots & AI assistants",
    desc: "Add AI chatbots, smart assistants and document Q&A to your site using LangChain, RAG, Gemini and Groq.",
    ideal: "Support automation, smart search",
  },
  {
    icon: "redesign",
    title: "Redesign & Maintenance",
    short: "Modernise an existing site",
    desc: "Turn an outdated site into a modern, mobile-friendly one — plus ongoing updates, fixes and improvements.",
    ideal: "Existing websites that need a refresh",
  },
];

// kind: "business" | "shop" | "app" | "ai"  — controls the mock preview style.
// Only live, deployed websites are listed here (code-only repos stay on GitHub).
// category: used by the filter in the "All projects" grid.
// client: set for work done for a company (shown under "Built for companies"); featured projects without it are personal.
// image: optional screenshot path (e.g. import it or put it in /public) to replace the mock preview.
export const projects = [
  {
    title: "Royal Infra",
    subtitle: "Real-estate website for a Bengaluru property firm",
    link: "https://royalinfra.net.in/",
    category: "Business Websites",
    kind: "business",
    color: "#D4A537",
    featured: true,
    client: "Royal Infra · Real-estate company",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Zoho CRM", "Tailwind CSS"],
    desc: "A live business website for Royal Infra, a unit of Royal Enterprises — showcasing new-launch properties across North Bangalore with prices and details, plus home loans, interior design and property services, with callback and WhatsApp enquiries.",
    highlights: ["Featured property listings", "Services & 4-step buying process", "Callback & WhatsApp enquiries", "Leads managed in Zoho CRM"],
  },
  {
    title: "Wander Realtors",
    subtitle: "Property-advisory website for a Bengaluru realtor",
    link: "https://wanderrealtors.com/",
    category: "Business Websites",
    kind: "business",
    color: "#4D7A2C",
    featured: true,
    client: "Wander Realtors · Real-estate company",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Zoho CRM"],
    desc: "A live website for Wander Realtors, a Bengaluru property advisory — curated new-launch projects across North Bangalore with prices and configurations, resale listings, plus home loans, interior design and allied property services, with a blog and Q&A.",
    highlights: ["New-launch & resale listings", "Loans, interiors & property services", "Blog and Q&A sections", "Leads managed in Zoho CRM"],
  },
  {
    title: "AI Finance Advisor",
    subtitle: "Personal finance dashboard with an AI advisor",
    link: "https://ai-finance-advisor-client.onrender.com",
    category: "Web Apps & AI",
    kind: "app",
    color: "#10B981",
    featured: true,
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini & Groq AI", "Python ML", "Chart.js"],
    desc: "A full-stack money manager: track income, expenses and investments, see spending in interactive charts, and chat with an AI advisor that gives personalised financial guidance and predictions.",
    highlights: ["AI financial advisor chat", "Income, expense & investment tracking", "Interactive dashboard charts", "ML-based finance predictions"],
  },
  {
    title: "AI Mock Interview",
    subtitle: "AI-powered interview practice platform",
    link: "https://ai-intgrated-mock-interview-frontend.onrender.com",
    category: "Web Apps & AI",
    kind: "ai",
    color: "#34D399",
    featured: true,
    tech: ["MERN Stack", "Gemini API"],
    desc: "A full-stack platform that generates interview questions, records answers and gives AI-driven feedback so users can track their progress over time.",
    highlights: ["Gemini AI feedback", "Session recording", "Progress tracking"],
  },
  {
    title: "E-Commerce Store",
    subtitle: "Online store with AI chatbot & payments",
    link: "https://e-commerce-j29i.onrender.com",
    category: "E-commerce",
    kind: "shop",
    color: "#A78BFA",
    featured: true,
    tech: ["Node.js", "Express.js", "MongoDB", "Razorpay", "AI Chatbot"],
    desc: "A full e-commerce store with product listings, search & filters, cart, user accounts and Razorpay checkout — plus an AI chatbot that answers product and order questions in real time.",
    highlights: ["Razorpay payment gateway", "AI support chatbot", "Cart, auth & orders"],
  },
  {
    title: "VB Construction",
    subtitle: "Business website for a construction company",
    link: "https://vb-construction-frontend.onrender.com",
    category: "Business Websites",
    kind: "business",
    color: "#F59E0B",
    tech: ["React.js", "JavaScript", "CSS"],
    desc: "A modern, responsive company website showcasing services, completed projects, company profile and an enquiry form that lets prospects reach the business directly.",
    highlights: ["Services & project showcase", "Enquiry / contact forms", "Fully responsive layout"],
  },
  {
    title: "Unix Aquatech",
    subtitle: "Corporate website for a water-treatment company",
    link: "https://unix-aquatech-frontend.onrender.com",
    category: "Business Websites",
    kind: "business",
    color: "#38BDF8",
    tech: ["React.js", "JavaScript", "CSS"],
    desc: "A clean corporate site presenting water-treatment solutions, products, services and client information with a clear path to contact the team.",
    highlights: ["Products & solutions pages", "Client showcase", "Clean corporate UI"],
  },
  {
    title: "Social Activity Feed",
    subtitle: "Social platform with posts, likes & comments",
    link: "https://social-activity-feed-qt3c.onrender.com",
    category: "Web Apps & AI",
    kind: "app",
    color: "#F472B6",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    desc: "Users create accounts, share posts, like content and comment — a responsive social experience with a full backend.",
  },
  {
    title: "Food Recipe Finder",
    subtitle: "API-based recipe search app",
    link: "https://food-recipe-apibased-frontend.onrender.com",
    category: "Web Apps & AI",
    kind: "shop",
    color: "#FB923C",
    tech: ["MERN Stack", "Spoonacular API"],
    desc: "Search recipes by ingredient, meal type or diet with real-time suggestions and dynamic results from a third-party API.",
  },
  {
    title: "TikTok-style Video Player",
    subtitle: "Vertical short-video experience",
    link: "https://tiktok-player-prateekgballari.onrender.com",
    category: "Web Apps & AI",
    kind: "app",
    color: "#F43F5E",
    tech: ["React.js", "JavaScript", "CSS"],
    desc: "Smooth vertical scrolling, autoplay and optimized video loading for a seamless short-video feed.",
  },
];

export const experience = [
  {
    title: "Full Stack Web Development Intern",
    company: "Octopus Estates, Bengaluru",
    duration: "Nov 2026 – Present",
    current: true,
    desc: "Developed and deployed 3+ fully responsive MERN web applications end to end. Integrated Zoho CRM APIs to fetch property listings dynamically and capture customer enquiries as CRM leads, building lead-generation workflows with centralized lead management.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Zoho CRM"],
  },
  {
    title: "Programmer Analyst Trainee",
    company: "Cognizant Technology Solutions",
    duration: "May 2026 – June 2026",
    desc: "Intensive training in IBM App Connect Enterprise — building integration flows, message routing and data transformation with SOAP & REST web services, XML, JSON and ESQL.",
    tech: ["IBM ACE", "IBM MQ", "SOAP", "REST APIs", "ESQL", "Java"],
  },
  {
    title: "Full Stack Web Development Intern",
    company: "Edutainer IT Solutions",
    duration: "Jan 2026 – Apr 2026",
    desc: "Built responsive full-stack apps with React, Node.js, Express and MongoDB — REST APIs, authentication, CRUD, forms, search and filtering, tested with Postman.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Postman"],
  },
  {
    title: "MERN Stack Web Development Intern",
    company: "CODTECH IT Solutions Pvt. Ltd.",
    duration: "Dec 2025 – Apr 2026",
    desc: "Shipped multiple MERN applications: a weather app, real-time chat, a real-time collaboration tool and a productivity tracker extension.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO"],
  },
];

export const skillGroups = [
  { name: "Frontend", items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"] },
  { name: "Backend", items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT Auth", "IBM ACE", "ESQL"] },
  { name: "Databases", items: ["MongoDB", "MySQL"] },
  { name: "AI", items: ["LangChain", "RAG", "Groq API", "Gemini API", "AI Chatbots"] },
  { name: "Languages & Tools", items: ["Java", "Python", "C", "Git & GitHub", "Docker", "Postman"] },
];
