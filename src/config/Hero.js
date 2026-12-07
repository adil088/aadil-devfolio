import Java from "@/components/technologies/Java";
import ReactIcon from "@/components/technologies/ReactIcon";
import { Leaf } from "lucide-react";
import Database from "@/svgs/Database";
import Github from "@/svgs/Github";
import Instagram from "@/svgs/Instagram";
import LinkedIn from "@/svgs/LinkedIn";
import Mail from "@/svgs/Mail";
import Medium from "@/svgs/Medium";
import Pinterest from "@/svgs/Pinterest";
import X from "@/svgs/X";
import YouTube from "@/svgs/YouTube";

export const heroConfig = {
  name: "Aadil",
  title: "Senior Software Engineer",

  skills: [
    {
      name: "Java",
      href: "https://www.java.com/en/",
      component: "Java",
    },
    {
      name: "Spring Boot",
      href: "https://spring.io/projects/spring-boot",
      component: "SpringBoot",
    },
    {
      name: "React",
      href: "https://react.dev/",
      component: "ReactIcon",
    },
  ],

  button: {
    variant: "default",
    text: "Get in touch",
    href: "/contact",
    icon: (
      <svg
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className="text-white dark:text-black"
      >
        <path d="M21.936 5.17077L18.9059 19.3546C18.6802 20.3539 18.1 20.5795 17.2618 20.1282L12.7166 16.7757L10.4923 18.9033C10.2666 19.1289 10.041 19.3546 9.5252 19.3546L9.8798 14.6804L18.3578 6.97598C18.7124 6.62138 18.2611 6.49244 17.8098 6.78256L7.26869 13.4232L2.72343 12.037C1.72412 11.7147 1.72412 11.0377 2.94908 10.5864L20.6144 3.72015C21.4847 3.46227 22.2262 3.91357 21.936 5.17077Z" />
      </svg>
    ),
  },
};

export const socialLinks = [
  {
    name: "X",
    href: "https://x.com/aadil_twt",
    icon: <X />,
  },

  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/aadil088/",
    icon: <LinkedIn />,
  },
  {
    name: "Github",
    href: "https://github.com/adil088",
    icon: <Github className={"text-white"} />,
  },

  {
    name: "YouTube",
    href: "https://youtube.com/@N00bNation-t1w",
    icon: <YouTube />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/aadil088",
    icon: <Instagram />,
  },

  {
    name: "Email",
    href: "mailto:adil88.mohd@gmail.com",
    icon: <Mail />,
  },
  // {
  //   name: "Medium",
  //   href: "https://igmoni.medium.com/",
  //   icon: <Medium />,
  // },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/aadil088/",
    icon: <Pinterest />,
  },
];

export const coverVideos = [
  "/assets/sukuna.mp4",
  "assets/onePiece.mp4",
  "assets/jjk.mp4",
  "assets/bleach.mp4",
];

export const links = [
  {
    name: "Java",
    link: "https://www.java.com/en/",
    icon: <Java className="size-4 shrink-0" />,
  },
  {
    name: "Spring Boot",
    link: "https://spring.io/projects/spring-boot",
    icon: <Leaf size={16} />,
  },
  {
    name: "SQL",
    link: "https://en.wikipedia.org/wiki/SQL",
    icon: <Database />,
  },
  {
    name: "React",
    link: "https://react.dev/",
    icon: <ReactIcon />,
  },
];
