import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Gopalreddy",
  initials: "GR",
  url: "https://www.linkedin.com/in/gopal-reddy-illuri/",
  location: "Hyderabad, Telangana",
  locationLink: "https://maps.google.com/?q=Hyderabad",
  description:
    "Entry-level Java Full Stack Developer focused on Spring Boot, React, secure REST APIs, and scalable backend systems.",
  summary:
    "Entry-level Full Stack Software Developer with strong academic experience in Java, Spring Boot, React, and REST API development. Hands-on project experience building enterprise-style applications including e-commerce systems, job portals, and real-time chat platforms. Comfortable with backend development, database connectivity, JWT-based security, debugging, CI/CD simulation, and cloud deployment fundamentals aligned with modern SDLC and Agile practices.",
  avatarUrl: "/my-photo1.jpeg",
  skills: [
    { name: "Java", icon: Java },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Spring Boot", icon: Java },
    { name: "MySQL", icon: Postgresql },
    { name: "MongoDB", icon: Nodejs },
    { name: "Spring Security", icon: Java },
    { name: "JWT", icon: Typescript },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "reddygopal83945@gmail.com",
    tel: "+919381910803",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/gopal-reddy-illuri/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://www.linkedin.com/in/gopal-reddy-illuri/",
        icon: Icons.x,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:reddygopal83945@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "E-Commerce Web Application",
      href: "#",
      badges: ["Academic"],
      location: "Lab Project",
      title: "Spring Boot + React + JWT",
      logoUrl: "/ecommerce.jpg",
      start: "Jan 2024",
      end: "Jun 2024",
      description:
        "Developed a full stack e-commerce platform with product management, cart operations, and user authentication. Designed REST APIs and integrated MySQL with JPA/Hibernate for transactional data handling. Implemented JWT-based authentication and role-based authorization, plus debugging and performance tuning with log analysis.",
    },
    {
      company: "Job Portal System",
      href: "#",
      badges: ["Academic"],
      location: "Lab Project",
      title: "Spring Boot + React + PostgreSQL",
      logoUrl: "/job-portal.png",
      start: "Jul 2024",
      end: "Dec 2024",
      description:
        "Built an enterprise-style portal supporting recruiter and candidate modules. Developed APIs for job posting, application tracking, and resume upload. Integrated PostgreSQL with JPA, implemented Spring Security + JWT, and added email notifications with backend testing and troubleshooting.",
    },
    {
      company: "Real-Time Chat Application",
      href: "#",
      badges: ["Academic"],
      location: "Lab Project",
      title: "Spring Boot + WebSocket + React + MongoDB",
      logoUrl: "/realtime-chat.avif",
      start: "Jan 2025",
      end: "May 2025",
      description:
        "Developed a real-time messaging application using Spring Boot WebSocket for bidirectional communication. Designed APIs for user management and integrated MongoDB for dynamic message storage. Implemented authentication and optimized message delivery while improving app stability through monitoring and debugging.",
    },
  ],
  education: [
    {
      school: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
      href: "#",
      degree: "Bachelor of Technology - Electronics and Communication Engineering (CGPA: 7.48)",
      logoUrl: "/veltech.png",
      start: "Sep 2021",
      end: "Jun 2025",
    },
  ],
  projects: [
    {
      title: "E-Commerce Web Application",
      href: "#",
      dates: "Jan 2024 - Jun 2024",
      active: false,
      description:
        "Full-stack e-commerce platform with REST APIs, secure JWT authentication, role-based access control, and MySQL data layer using JPA/Hibernate.",
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "JWT",
        "MySQL",
        "JPA/Hibernate",
      ],
      links: [],
      image: "/ecommerce.jpg",
      video: "",
    },
    {
      title: "Job Portal System",
      href: "#",
      dates: "Jul 2024 - Dec 2024",
      active: false,
      description:
        "Job portal supporting recruiter and candidate workflows with secure authentication, PostgreSQL integration, REST APIs, and email notifications.",
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "PostgreSQL",
        "Spring Security",
        "JWT",
      ],
      links: [],
      image: "/job-portal.png",
      video: "",
    },
    {
      title: "Real-Time Chat Application",
      href: "#",
      dates: "Jan 2025 - May 2025",
      active: false,
      description:
        "Bidirectional chat app using Spring Boot WebSocket, React, and MongoDB with secured user access and optimized message delivery performance.",
      technologies: [
        "Java",
        "Spring Boot",
        "WebSocket",
        "React",
        "MongoDB",
      ],
      links: [],
      image: "/realtime-chat.avif",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Java Programming Fundamentals",
      dates: "Certification",
      location: "Online",
      description: "Completed foundational Java programming certification.",
      image: "",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "#",
        },
      ],
    },
    {
      title: "Spring Boot & Microservices",
      dates: "Certification",
      location: "Online",
      description: "Completed coursework focused on microservices and backend development.",
      image: "",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "#",
        },
      ],
    },
    {
      title: "Microsoft Azure Fundamentals (AZ-900)",
      dates: "Certification",
      location: "Online",
      description: "Completed Azure cloud fundamentals coursework.",
      image: "",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "#",
        },
      ],
    },
  ],
} as const;

