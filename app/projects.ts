
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  role: string;
  technologies: string[];
  image: string;
  color: string;
  featured: boolean;
  status: string;
  projectType: string;
  background: string;
  contributions: string[];
  features: string[];
  development: string;
  outcome: string;
  links: {
    label: string;
    url: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "vermont-biodiversity",
    title: "Vermont Biodiversity",
    category: "Client Project · Full-Stack Development",
    description:
      "An interactive educational platform developed in collaboration with Vermont Day School's LEGO club, featuring personalized biodiversity recommendations, wildlife reporting, interactive maps, and an administrative dashboard.",
    role: "Full-Stack Developer",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Vercel",
    ],
    image: "/projects/vermont-biodiversity.png",
    color: "#e1e9dc",
    featured: true,
    status: "Deployed",
    projectType: "Collaborative development",

    background:
      "Vermont Biodiversity was developed in collaboration with Vermont Day School's LEGO club to encourage community participation in local biodiversity initiatives. The project required translating ideas from elementary school students into an accessible, functional web application that could be used by students, educators, and community members.",

    contributions: [
      "Developed a personalized recommendation system based on user survey responses.",
      "Built wildlife sighting submission functionality with photo uploads and geographic map markers.",
      "Developed an administrative dashboard for reviewing, approving, and rejecting user submissions.",
      "Implemented invitation-based administrator registration and authentication.",
      "Configured database access policies to separate public and administrative permissions.",
      "Built a system for submitting, reviewing, and publishing biodiversity recommendation ideas.",
      "Translated student and educator feedback into technical features and interface improvements.",
    ],

    features: [
      "Personalized biodiversity recommendations",
      "Interactive survey and dashboard",
      "Wildlife sighting submissions",
      "Photo uploads",
      "Interactive Vermont map",
      "Administrative review dashboard",
      "Invitation-based administrator registration",
      "Community recommendation submissions",
    ],

    development:
      "The application was developed using Next.js and TypeScript, with Supabase providing database management, authentication, and storage. Particular attention was given to accessibility, ease of navigation, and database permissions. Development involved balancing the students' creative ideas with practical technical requirements, while ensuring that publicly submitted content could be reviewed by educators before publication.",

    outcome:
      "The project resulted in a deployed educational application that connects student-led environmental initiatives with community participation. It also provided experience working directly with nontechnical stakeholders, implementing their requirements, and maintaining a functional application beyond its initial development.",

    links: [
  {
    label: "View live application",
    url: "https://vermont-biodiversity-opal.vercel.app/login",
  },
],
  },

  {
    slug: "korea-go",
    title: "Korea-Go",
    category: "Educational Technology",
    description:
      "A mobile-first language and culture learning application designed for travelers preparing to visit South Korea.",
    role: "Lead Technical Developer · UI/UX",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Vercel",
    ],
    image: "/projects/korea-go.png",
    color: "#eae5f6",
    featured: true,
    status: "Deployed prototype",
    projectType: "Interdisciplinary academic project",

    background:
      "Korea-Go was developed as part of an interdisciplinary university project exploring language learning through technology. The application addresses the needs of travelers who want to learn practical Korean language skills and cultural knowledge before visiting South Korea, but may not have the time or resources to enroll in a formal language course.",

    contributions: [
      "Served as the lead technical developer on an interdisciplinary team.",
      "Translated educational and language-learning requirements into functional application features.",
      "Developed the mobile-first application interface and navigation.",
      "Implemented the learning dashboard and lesson-related functionality.",
      "Contributed to user experience design, wireframing, and interface refinement.",
      "Collaborated with teammates from non-computer-science backgrounds throughout development.",
      "Incorporated user feedback into design and usability decisions.",
      "Developed a web-based project case study documenting the application and its design process.",
    ],

    features: [
      "Mobile-first interface",
      "Structured language learning units",
      "Placement and skill-check activities",
      "Interactive learning exercises",
      "Unit review activities",
      "Cultural learning content",
      "Friends and social features",
      "Personalized learning experience",
    ],

    development:
      "The development process combined software engineering, second language studies, and user experience design. Initial concepts were explored through paper wireframes and digitized user flows before being translated into a working application. As the lead technical developer, I worked closely with teammates to ensure that pedagogical objectives were reflected in the application's functionality and interface.",

    outcome:
      "Korea-Go demonstrates my ability to collaborate across academic disciplines and transform educational research into an interactive digital product. User feedback informed the refinement of the application's navigation, visual presentation, and learning experience.",

    links: [
  {
    label: "View live application",
    url: "https://korea-go.vercel.app",
  },
],
  },

  {
    slug: "hip-hop-archive",
    title: "Hip-Hop Archive",
    category: "Digital Humanities",
    description:
      "An interactive digital archive exploring the history, cultural significance, and evolution of hip-hop.",
    role: "Developer · Researcher",
    technologies: [
      "Next.js",
      "Vercel",
    ],
    image: "/projects/hip-hop-archive.png",
    color: "#e8dfd6",
    featured: false,
    status: "Deployed",
    projectType: "Independent digital humanities project",

    background:
      "The Hip-Hop Archive explores how web development can be used to communicate historical and cultural research. The project combines my backgrounds in Computer Science and American Studies by presenting hip-hop history through an interactive digital format rather than a traditional written research project.",

    contributions: [
      "Researched historical and cultural developments within hip-hop.",
      "Organized historical information into a structured digital experience.",
      "Developed an interactive timeline for exploring hip-hop history.",
      "Designed and implemented the website's interface.",
      "Deployed the application as an accessible online resource.",
    ],

    features: [
      "Interactive historical timeline",
      "Organized historical content",
      "Digital cultural archive",
      "Web-based educational resource",
    ],

    development:
      "The project focused on translating humanities research into a digital experience. Development decisions prioritized the organization and presentation of historical information, allowing visitors to explore cultural developments through an interactive interface.",

    outcome:
      "The project demonstrates how technical development can support cultural preservation, historical education, and public engagement with humanities research.",

    links: [
  {
    label: "Explore the archive",
    url: "https://hiphoparchive-nine.vercel.app",
  },
],
  },

  {
    slug: "shift-scheduler",
    title: "Shift Scheduler",
    category: "Full-Stack Development",
    description:
      "A web application designed to simplify employee scheduling, shift management, and user authentication.",
    role: "Full-Stack Developer",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "NextAuth",
    ],
    image: "/projects/shift-scheduler.png",
    color: "#e2e9f4",
    featured: false,
    status: "Application project",
    projectType: "Full-stack development",

    background:
      "Shift Scheduler was developed to explore how custom software can simplify employee scheduling and workplace organization. The application focuses on providing a centralized interface for managing scheduling information and authenticated user access.",

    contributions: [
      "Developed the application's full-stack architecture.",
      "Implemented user authentication using NextAuth.",
      "Integrated a PostgreSQL database for application data.",
      "Developed scheduling and shift management functionality.",
      "Designed an interface for accessing scheduling information.",
    ],

    features: [
      "User authentication",
      "Employee scheduling",
      "Shift management",
      "Persistent database storage",
      "Centralized scheduling interface",
    ],

    development:
      "Development focused on connecting a functional frontend with persistent database storage and authenticated user access. The project provided practical experience in developing database-driven applications and managing the relationship between frontend interfaces and backend functionality.",

    outcome:
      "Shift Scheduler demonstrates my ability to develop practical, database-driven software for workplace and organizational needs.",

    links: [
  {
    label: "View live application",
    url: "https://shift-scheduler-ryan.vercel.app/login",
  },
],
  },

  {
    slug: "codebloom",
    title: "CodeBloom",
    category: "Mobile Development · In Progress",
    description:
      "A mobile coding education application designed to make programming more approachable for girls through interactive lessons, coding exercises, and multiple programming languages.",
    role: "Independent Developer · Designer",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
    ],
    image: "/projects/codebloom.png",
    color: "#f5dcea",
    featured: false,
    status: "In active development",
    projectType: "Independent mobile application",

    background:
      "CodeBloom is an independent mobile application project focused on making computer science education more approachable for girls and beginner programmers. The project was inspired by my own experiences studying computer science and my interest in addressing barriers to participation in technical education.",

    contributions: [
      "Designed the application's concept, visual identity, and learning structure.",
      "Developed the mobile application using React Native and Expo.",
      "Created a structured programming curriculum progressing from introductory concepts toward algorithms and data structures.",
      "Implemented interactive lesson formats, including explanations, quizzes, and code-ordering exercises.",
      "Developed navigation and lesson progression functionality.",
      "Designed a language-selection approach supporting pseudocode, C, and C++.",
      "Implemented application theming and mobile interface components.",
    ],

    features: [
      "Mobile-first programming education",
      "Interactive programming lessons",
      "Code-ordering exercises",
      "Pseudocode, C, and C++ learning paths",
      "Structured curriculum",
      "Light and dark appearance modes",
    ],

    development:
      "CodeBloom is being developed independently, with an emphasis on gradual learning progression and reducing the intimidation associated with introductory programming. Early lessons provide guided explanations and interactive exercises, while later planned lessons will introduce increasingly independent code-writing tasks. The application is being developed iteratively using React Native and Expo.",

    outcome:
      "CodeBloom remains an ongoing project. Its long-term objective is to provide an approachable mobile learning environment that helps beginner programmers develop confidence and practical coding skills. Future development includes typed coding exercises and additional interactive learning functionality.",

    links: [
  {
    label: "Explore the prototype",
    url: "https://codebloom-five-kohl.vercel.app",
  },
],
  },

  {
    slug: "spark-studios-pixelboard",
    title: "Spark Studios — Pixelboard",
    category: "Educational Technology · Collaborative Project",
    description:
      "A collaborative educational technology project connecting digital development with hands-on LEGO design. My contributions included developing a student branch that enabled students to deploy their changes independently.",
    role: "Software Developer",
    technologies: [
      "Next.js",
      "TypeScript",
      "GitHub",
      "Vercel",
    ],
    image: "/projects/pixelboard.png",
    color: "#e4e7f5",
    featured: false,
    status: "Collaborative project",
    projectType: "Educational technology development",

    background:
      "The Spark Studios Pixelboard project connects software development with hands-on LEGO activities, providing students with an opportunity to engage with digital design and technology through a physical creative project. An important objective was to allow students to participate in the development process rather than simply use a finished application.",

    contributions: [
      "Contributed to the development of the educational web application.",
      "Created a dedicated student development branch within the project's GitHub repository.",
      "Configured a development workflow that enabled students to deploy their changes independently.",
      "Supported a collaborative environment where students could participate in software development.",
      "Worked within an existing codebase and collaborative development workflow.",
    ],

    features: [
      "Digital and physical LEGO design integration",
      "Dedicated student development branch",
      "Independent student deployments",
      "Collaborative software development workflow",
    ],

    development:
      "A central consideration was providing students with the ability to experiment with software development without interfering with the primary application. Establishing a separate student branch and deployment workflow created an environment in which students could make changes, explore development concepts, and see their work reflected in a deployed application.",

    outcome:
      "The project supported student participation in the software development process while maintaining separation between student experimentation and the primary application. It demonstrates my interest in making technical development accessible to younger and nontechnical users.",

    links: [
  {
    label: "View live application",
    url: "https://pixelboard-coral.vercel.app",
  },
],
  },
];
