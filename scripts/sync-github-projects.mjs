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
]);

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

This project is part of Adil Mohammed's GitHub portfolio and is available as open-source software on GitHub.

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
