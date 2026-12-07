import ExpressJs from "@/components/technologies/ExpressJs";
import Figma from "@/components/technologies/Figma";
import Java from "@/components/technologies/Java";
import JavaScript from "@/components/technologies/JavaScript";
import NextJs from "@/components/technologies/NextJs";
import NodeJs from "@/components/technologies/NodeJs";
import Postman from "@/components/technologies/PostMan";
import Prisma from "@/components/technologies/Prisma";
import PostgreSQL from "@/components/technologies/PSQL";
import Python from "@/components/technologies/Python";
import ReactIcon from "@/components/technologies/ReactIcon";
import SpringBoot from "@/components/technologies/SpringBoot";
import TailwindCss from "@/components/technologies/TailwindCss";
import TypeScript from "@/components/technologies/TypeScript";
import Code from "@/svgs/Code";
import Conversion from "@/svgs/Conversion";
import Database from "@/svgs/Database";
import Mentor from "@/svgs/Mentor";

export const mySkills = [
  <Java key="java" />,
  <SpringBoot key="springboot" />,
  <ReactIcon key="react" />,
  <NextJs key="nextjs" />,
  <TailwindCss key="tailwindcss" />,
  <NodeJs key="nodejs" />,
  <JavaScript key="javascript" />,
  <Postman key={"postman"} />,
  <ExpressJs key={"expressJs"} />,
  <PostgreSQL key={"postgreSQL"} />,
  <Python key="python" />,

];

export const about = {
  name: "Mohd Adil",
  desc: `Senior Software Engineer with 5 years of experience building scalable Java applications, RESTful APIs, and workflow-driven enterprise systems.`,
  logoLight: "/assets/aadil.jpg?v=2",
  logoDark: "/assets/aadil.jpg?v=2",
};

export const experience = [
  {
    period: "Aug 2025 - Present",
    job: "Senior Member Technical Staff",
    company: "NEC Corporation India Pvt. Ltd - Noida, UP",
    points: [
      "Build and maintain scalable enterprise applications using Spring Boot, MySQL, PostgreSQL, and REST APIs.",
      "Develop workflow modules for loan management, subsidies, patient tracking, approvals, and regulatory audit logging.",
      "Optimize paginated and cross-module APIs with JPA/Hibernate and integrate ReactJS dashboards.",
      "Deploy applications on AWS and manage PostgreSQL-to-MySQL migrations for production environments.",
    ],
  },
  {
    period: "Nov 2021 - Aug 2025",
    job: "Software Engineer",
    company: "Coforge Limited - Greater Noida, UP",
    points: [
      "Designed end-to-end solutions with Core Java and Spring Boot to improve application performance and scalability.",
      "Optimized existing systems, unit-tested business logic, and collaborated with cross-functional teams.",
      "Designed and optimized SQL queries, views, and stored procedures for large-scale applications.",
    ],
  },
];

export const education = [
  {
    period: "2018 - 2021",
    course: "Bachelor's of Engineering",
    college: "Institute of Engineering & Technology, Agra",
  },
];

export const features = [
  {
    heading: "Backend Engineering",
    subheading:
      "Build scalable enterprise systems with Java, Spring Boot, REST APIs, JPA, and microservices.",
    iconType: "code",
    icon: <Code />,
  },
  {
    heading: "Database & Performance",
    subheading:
      "Optimize SQL, relational schemas, migrations, pagination, and high-volume data workflows.",
    iconType: "conversion",
    icon: <Conversion />,
  },
  {
    heading: "Cloud & Delivery",
    subheading:
      "Deploy and scale applications on AWS with maintainable, production-ready processes.",
    iconType: "database",
    icon: <Database />,
  },
  {
    heading: "End-to-End Delivery",
    subheading:
      "Connect backend services, React interfaces, testing, and complex approval workflows.",
    iconType: "mentor",
    icon: <Mentor />,
  },
];
