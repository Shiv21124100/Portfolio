export const skillGroups = [
  {
    name: "Programming Languages",
    skills: ["Python", "JavaScript", "C++"],
  },
  {
    name: "Frontend Development",
    skills: ["Next.js", "React.js", "Tailwind CSS", "HTML", "CSS", "Chart.js", "Material UI"],
  },
  {
    name: "Backend Development",
    skills: ["FastAPI", "Node.js", "Express.js", "RESTful APIs", "Pydantic", "JWT", "RBAC"],
  },
  {
    name: "AI & Generative AI",
    skills: ["Agentic AI", "LLMs", "LangChain", "RAG", "Prompt Engineering", "Groq API", "Vector Embeddings"],
  },
  {
    name: "Databases",
    skills: ["MongoDB", "SQL", "Qdrant", "Vector Databases"],
  },
  {
    name: "Developer Tools & Cloud",
    skills: ["Git", "GitHub", "Docker", "Postman", "Vercel", "Render", "uv"],
  },
  {
    name: "Computer Science",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"],
  },
]

export const projects = [
  {
    title: "RefundPilot",
    subtitle: "Multi-Tenant Autonomous Support & Refund Agent",
    description:
      "An Agentic AI backend that verifies return policies and initiates refund workflows to automate Tier-1 customer support tasks.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    technologies: ["Python", "FastAPI", "LangChain", "Groq API", "Qdrant", "Pydantic"],
    features: [
      "Tenant isolation with X-Tenant-ID and scoped tools",
      "Metadata-filtered RAG for tenant-specific policy and order data",
      "LangChain agent workflows with Groq LLM inference",
      "Validated refund tools and asynchronous reasoning traces",
    ],
    date: "Sep 2026 – Nov 2026",
    liveUrl: undefined,
    githubUrl: undefined,
  },
  {
    title: "Crypto Market Analytics Dashboard",
    subtitle: "Real-Time Market Data Visualization",
    description:
      "A responsive cryptocurrency dashboard that brings live market data, historical performance, and interactive charts together.",
    image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=800&h=600&fit=crop",
    technologies: ["React.js", "Chart.js", "Material UI", "External APIs", "Framer Motion"],
    features: [
      "Live cryptocurrency market data from external APIs",
      "Interactive price and historical performance charts",
      "Responsive layouts and reusable dashboard components",
      "Animated interface elements with Framer Motion",
    ],
    date: undefined,
    liveUrl: undefined,
    githubUrl: undefined,
  },
  {
    title: "HireFlow",
    subtitle: "AI Mock Interview Practice Platform",
    description:
      "A full-stack interview practice platform for DSA, core CS, and system design, built to support more than 50 active users.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Vercel", "Render"],
    features: [
      "REST APIs for user sessions and interview workflows",
      "JWT authentication and protected user resources",
      "In-browser code execution with instant output",
      "MongoDB performance analytics and score tracking",
    ],
    date: "Jun 2026 – Aug 2026",
    liveUrl: undefined,
    githubUrl: undefined,
  },
]

export const experience = {
  role: "Software Development Intern",
  company: "S Square IT Solutions Private Limited",
  location: "Pune, Maharashtra",
  highlights: [
    "Engineered and integrated REST APIs with frontend applications, reducing feature turnaround time by 30%.",
    "Built backend workflows with structured request and response handling, Pydantic validation, and exception handling.",
    "Created Postman API test suites to find integration issues and reduce production defects.",
    "Implemented JWT authentication and role-based access control for secure sessions and data access.",
    "Prototyped LLM and RAG pipelines using vector embeddings for document retrieval and context-aware queries.",
  ],
}

export const education = [
  {
    institution: "Bihar Engineering University",
    program: "Bachelor of Technology in Computer Science",
    period: "2022 – 2026",
    result: "CGPA: 7.91",
  },
  {
    institution: "Gayan Bharti National School",
    program: "Senior Secondary Education",
    period: "2020 – 2021",
    result: "91%",
  },
]

export const achievements = [
  "Solved 200+ problems on LeetCode and GeeksforGeeks",
  "Winner of a college-level hackathon organized by the Hackathon Club",
  "NPTEL Operating Systems — ranked in the top 5%",
  "Completed the NPTEL Database Management Systems certification",
]
