import fs from "node:fs";
import path from "node:path";

const username = "adil088";
const projectDirectory = path.resolve("src/data/projects");
const configPath = path.resolve("src/config/Projects.js");
const excludedRepositories = new Set([
  "GenAI-KrishNaik",
  "paper-dogfight-backend",
  "email-utility",
  "backend-project",
  "aadil-devfolio",
]);
const showOnHomeProjects = new Set([
  "paper-dogfight",
  "BookMyShow-BackEnd",
  "e-commerce",
  "FaceDetector",
  "VoiceAssistant",
  "FlappyBirdGame",
]);
const projectDescriptions = {
  "aadil-devfolio":
    "A personal developer portfolio built with Next.js, React, and Tailwind CSS. It brings together project showcases, technical writing, and profile pages in a responsive site, with content maintained alongside the source code.",
  "paper-dogfight":
    "A JavaScript browser game project built with Vite and available as a live web app. Explore the client-side code and configuration behind the experience, or try the deployed version.",
  "e-commerce":
    "A Java-based e-commerce project organized as a Maven application. It provides a foundation for exploring how online shopping experiences can be built with server-side Java.",
  BuyMeACoffee:
    "A JavaScript frontend for a Buy Me a Coffee-style experience, designed around the simple idea of letting supporters show appreciation for a creator. Browse the client-side project and its interface code.",
  "BookMyShow-BackEnd":
    "A modular backend for a movie-ticket booking platform, with separate services for core data, customer-facing requests, and email notifications. Built with Java and Spring Boot, it uses PostgreSQL, JWT authentication, and JavaMail to support movie discovery and booking workflows.",
  "blog-app":
    "A full-stack blogging application built with the MERN stack and Tailwind CSS. Its separate client and API codebases bring together a responsive reading and publishing experience with a JavaScript backend.",
  "mern-estate":
    "A full-stack real-estate application built with MongoDB, Express, React, and Node.js. The project pairs a client interface with an API to support a property-focused browsing experience, styled with Tailwind CSS.",
  MyntraClone:
    "A JavaScript e-commerce interface inspired by Myntra, with separate frontend and backend code. The project recreates a fashion-shopping experience and offers a practical look at building a multi-part web application.",
  inotebook:
    "A full-stack note-taking application with a React client and a separate backend. It provides a place to create and organize notes while exploring how the frontend and server work together.",
  NewsApp:
    "A React application for browsing news in a clean, focused interface. Its component-based frontend offers a practical example of building a content discovery experience with JavaScript.",
  FaceDetector:
    "A Python computer-vision project that uses OpenCV and a Haar cascade classifier to detect faces. It demonstrates a straightforward way to apply image-processing tools to a real-world recognition task.",
  VoiceAssistant:
    "A lightweight voice-assistant project written in Python. It explores how a desktop assistant can listen for spoken input and respond through a small, approachable application.",
  TodoList:
    "A simple to-do list built with HTML, CSS, and JavaScript. Add everyday tasks, keep track of what needs attention, and see the fundamentals of interactive browser interfaces in action.",
  TextUtils:
    "A React-based text utility for making common text transformations through a simple web interface. The project pairs reusable UI components with practical tools for working with text.",
  FlappyBirdGame:
    "A Python arcade game built with Pygame and inspired by Flappy Bird. Guide the character through obstacles, with the project demonstrating a game loop, keyboard input, and 2D rendering.",
};

const response = await fetch(
  `https://api.github.com/users/${username}/repos?per_page=100&type=owner&sort=updated`,
  {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "devfolio-project-sync",
    },
  }
);

if (!response.ok) {
  throw new Error(`GitHub API returned ${response.status}`);
}

const repos = (await response.json())
  .filter(
    (repo) =>
      !repo.fork &&
      !repo.archived &&
      !excludedRepositories.has(repo.name)
  )
  .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function technologies(repo) {
  const language = repo.language;
  if (!language) return ["Git"];
  if (language === "Jupyter Notebook") return ["Python", "Jupyter Notebook"];
  if (language === "JavaScript") return ["JavaScript"];
  if (language === "HTML") return ["HTML", "CSS", "JavaScript"];
  return [language];
}

fs.mkdirSync(projectDirectory, { recursive: true });
for (const file of fs.readdirSync(projectDirectory)) {
  if (file.endsWith(".mdx")) {
    fs.unlinkSync(path.join(projectDirectory, file));
  }
}

const navigationProjects = [];

for (const [index, repo] of repos.entries()) {
  const slug = slugify(repo.name);
  const description =
    projectDescriptions[repo.name] ||
    repo.description ||
    `A ${repo.language || "software"} project developed and maintained by ${username}.`;
  const live = repo.homepage?.trim() || "";
  const repoTechnologies = technologies(repo);
  const date = (repo.created_at || repo.pushed_at).slice(0, 10);
  const status = "Working";

  const mdx = `---
title: ${JSON.stringify(repo.name)}
shortTitle: ${JSON.stringify(repo.name)}
desc: ${JSON.stringify(description)}
technologies: ${JSON.stringify(repoTechnologies)}
github: ${JSON.stringify(repo.html_url)}
live: ${JSON.stringify(live)}
timeline: ${JSON.stringify(date.slice(0, 4))}
role: "Developer"
team: "Solo"
status: "${status}"
featured: ${index < 4}
showOnHome: ${showOnHomeProjects.has(repo.name)}
challenges: ${JSON.stringify([
    "Designing the project structure",
    "Implementing core functionality",
  ])}
learnings: ${JSON.stringify([
    "Practical software development",
    "Version control and project maintenance",
  ])}
isPublished: true
tags: ["Working"]
date: "${date}"
---

# ${repo.name}

## Overview

${description}

This project is part of Adil's GitHub portfolio and is available as open-source software on GitHub.

## Source Code

Explore the repository, implementation, and latest updates on [GitHub](${repo.html_url}).

${live ? `## Live Project\n\nVisit the deployed project at [${live}](${live}).\n\n` : ""}## Technologies

${repoTechnologies.map((technology) => `- **${technology}**`).join("\n")}
`;

  fs.writeFileSync(path.join(projectDirectory, `${slug}.mdx`), mdx);
  navigationProjects.push({
    title: repo.name,
    slug,
  });
}

const config = `export const projectDetails = {
  title: "Projects",
  desc: "Building unique, high-performance solutions fueled by innovation and technical mastery.",
};

export const projects = [
${navigationProjects
  .map(
    (project, index) => `  {
    id: ${index + 1},
    title: ${JSON.stringify(project.title)},
    projectsDetailsPageSlug: "/projects/${project.slug}",
  }`
  )
  .join(",\n")}
];
`;

fs.writeFileSync(configPath, config);
console.log(`Synced ${repos.length} GitHub repositories.`);
