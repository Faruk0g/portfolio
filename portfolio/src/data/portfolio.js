export const profile = {
  name: "Ola",
  fullName: "Olowoeyo Faruq Olasunkanmi",
  role: "Web Developer",
  tagline: "I build clean, responsive and user-friendly web experiences.",
  bio: "I build and ship real websites for Nigerian businesses: fashion vendors, restaurants, salons and more. I have a degree in Electrical Engineering from Bells University of Technology, and I'm focused on turning ideas into fast, good-looking products people can actually use.",
  location: "Lagos, Nigeria",
  email: "Farukolowoeyo@gmail.com",
  github: "https://github.com/Faruk0g",
  linkedin: "https://linkedin.com/in/your-handle", // replace
  avatar: "/images/ola.jpg",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const heroBadges = [
  { label: "React", icon: "atom" },
  { label: "JavaScript", icon: "braces" },
  { label: "HTML & CSS", icon: "layout" },
  { label: "Responsive Design", icon: "smartphone" },
  { label: "Problem Solver", icon: "puzzle" },
];

export const about = {
  photo: "/images/about.jpg",
  heading: "A little about me",
  paragraphs: [
    "I'm a web developer based in Lagos, Nigeria. I studied Electrical and Electronics Engineering at Bells University of Technology, and that background shapes how I work: I like systems that are well planned, reliable and built to last.",
    "These days I build websites and web apps for real businesses, from storefronts with online payments to booking and portfolio sites, using React, Node.js and Supabase.",
  ],
  degree: {
    title: "B.Eng, Electrical & Electronics Engineering",
    school: "Bells University of Technology",
  },
  interests: ["Tech", "Design", "Football", "Travel"],
};

export const goals = [
  "Land a junior frontend role",
  "Build a strong portfolio",
  "Keep growing my web design business",
  "Secure a Canada master's (UNB)",
  "Build financial freedom",
  "Travel the world",
];

export const skills = [
  { key: "html", label: "HTML", color: "#e34f26" },
  { key: "css", label: "CSS", color: "#1572b7" },
  { key: "js", label: "JavaScript", color: "#f0c800" },
  { key: "react", label: "React", color: "#28b5d8" },
  { key: "node", label: "Node.js", color: "#3c873a" },
  { key: "supabase", label: "Supabase", color: "#3ecf8e" },
  { key: "git", label: "Git & GitHub", color: "#f05032" },
  { key: "tailwind", label: "Tailwind CSS", color: "#38bdf8" },
  { key: "vscode", label: "VS Code", color: "#0078d7" },
  { key: "paystack", label: "Paystack", color: "#0ba4db" },
];

export const learning = [
  { key: "react", label: "React (advanced concepts)" },
  { key: "next", label: "Next.js" },
  { key: "ts", label: "TypeScript" },
  { key: "python", label: "Python" },
  { key: "uiux", label: "UI/UX Design" },
];

export const projects = [
  {
    slug: "weartee",
    title: "WearTee.ng",
    subtitle: "Online store for a fashion brand",
    description:
      "A live e-commerce site for a fashion brand with product listing, cart, Paystack checkout and order tracking, backed by Node.js and Supabase.",
    image: "/images/projects/weartee.jpg",
    tags: ["JavaScript", "Node.js", "Supabase", "Paystack"],
    live: "https://weartee.com.ng",
    github: "https://github.com/Faruk0g/Weartee",
    overview:
      "A complete online store for a fashion brand. Customers browse products, add to cart, pay securely with Paystack and track their orders. The backend verifies payments server-side and manages orders.",
    features: [
      "Clean, editorial storefront UI",
      "Product listing with badges, discounts and sorting",
      "Cart and checkout",
      "Paystack payments, verified on the server",
      "Order lookup and tracking",
      "No customer accounts needed",
    ],
    screenshots: [
      { label: "Home Page", src: "/images/projects/weartee-home.jpg" },
      { label: "Product Page", src: "/images/projects/weartee-product.jpg" },
      { label: "Cart Page", src: "/images/projects/weartee-cart.jpg" },
      {
        label: "Orders / Tracking",
        src: "/images/projects/weartee-orders.jpg",
      },
    ],
  },
  {
    slug: "touchline",
    title: "Touchline",
    subtitle: "Football academy management dashboard",
    description:
      "A dashboard for managing squads, attendance, fixtures and player assessments, with live stat cards and charts.",
    image: "/images/projects/touchline.jpg",
    tags: ["React", "Tailwind CSS", "Recharts"],
    live: "#",
    github: "https://github.com/Faruk0g",
    overview:
      "A management dashboard for a football academy, with a dark pitch-green design. Coaches can manage players, track attendance and review assessments in one place.",
    features: [
      "Add, edit, delete, filter and sort players",
      "Attendance tracking",
      "Fixtures and assessment reports",
      "Dynamic stat cards and charts",
      "Dismissible notifications",
    ],
    screenshots: [],
  },
  {
    slug: "marketstack",
    title: "Marketstack",
    subtitle: "React e-commerce storefront",
    description:
      "A React storefront with category filtering, a live cart badge, quantity controls and a validated checkout flow.",
    image: "/images/projects/marketstack.jpg",
    tags: ["React", "React Router", "Context API"],
    live: "#",
    github: "https://github.com/Faruk0g",
    overview:
      "A four-page React storefront built to practise state management and routing, with the cart handled by Context and useReducer and persisted in localStorage.",
    features: [
      "Home, product detail, cart and checkout pages",
      "Category filtering",
      "Add to cart with quantity and feedback",
      "Live cart badge",
      "Form validation and order confirmation",
    ],
    screenshots: [],
  },
  {
    slug: "swiftmart",
    title: "SwiftMart",
    subtitle: "Multi-page JavaScript storefront",
    description:
      "A vanilla JavaScript storefront with product details, cart, checkout, saved orders and a tracking page, built with ES modules.",
    image: "/images/projects/swiftmart.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "#",
    github: "https://github.com/Faruk0g",
    overview:
      "A multi-page storefront in plain JavaScript with no framework and no backend. Cart and orders persist in localStorage, and it's deployed on GitHub Pages.",
    features: [
      "Product listing and details pages",
      "Cart and checkout",
      "Order persistence",
      "Dynamic orders and tracking pages",
    ],
    screenshots: [],
  },
];

export const resume = {
  file: "/resume.pdf", // put your CV in public/resume.pdf
  education: [
    {
      degree: "B.Eng, Electrical & Electronics Engineering",
      school: "Bells University of Technology",
      period: "2020 - 2024",
    },
  ],
  experience: [
    {
      role: "Web Developer (Freelance)",
      company: "Self-employed",
      period: "Present",
      points: [
        "Build and launch websites for Nigerian businesses",
        "Online stores with Paystack payments and order tracking",
        "React, Node.js and Supabase projects",
      ],
    },
    {
      role: "Electrical Designs Intern",
      company: "Consultant Collaborative Partnership",
      period: "Aug - Oct 2022, Mar - Sep 2023",
      points: [
        "AutoCAD electrical drawings",
        "BOQ and tender documents",
        "Load calculations (basic)",
      ],
    },
  ],
  certifications: [
    { label: "HTML & CSS", status: "Completed" },
    { label: "JavaScript", status: "Completed" },
    { label: "React", status: "In Progress" },
    { label: "Python", status: "Learning" },
  ],
};

export const journey = [
  {
    id: "react",
    icon: "code",
    title: "React Journey",
    date: "Sep 10, 2026",
    excerpt:
      "From confusion to confidence. React is actually easier than I thought!",
    body: "State, props and components felt like a lot at first. Building real projects (a storefront, a dashboard, and now this portfolio) made it click. Next up: advanced patterns, Next.js and TypeScript.",
  },
  {
    id: "weartee",
    icon: "rocket",
    title: "Shipping WearTee.ng",
    date: "Sep 30, 2026",
    excerpt: "Taking a client store from idea to live site with real payments.",
    body: "Backend on Render, Supabase for storage, Paystack with server-side verification, and a custom domain with SSL. Going live taught me more than any tutorial did.",
  },
  {
    id: "focus",
    icon: "laptop",
    title: "Daily Focus",
    date: "Aug 28, 2026",
    excerpt:
      "Staying consistent, limiting distractions and coding every single day.",
    body: "I'm aiming for a few distraction-free hours of coding every day: one project at a time, finish what I start, and ship small improvements often.",
  },
];
