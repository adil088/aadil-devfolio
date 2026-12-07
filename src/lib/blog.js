import fs from "fs";
import path from "path";

import matter from "gray-matter";

const blogDirectory = path.join(process.cwd(), "src/data/blog");

export function getBlogPostSlugs() {
  if (!fs.existsSync(blogDirectory)) return [];

  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function getBlogPostBySlug(slug) {
  try {
    const fullPath = path.join(blogDirectory, `${slug}.mdx`);
    const source = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(source);

    if (data.isPublished !== true) return null;

    return {
      slug,
      content,
      title: data.title,
      desc: data.desc,
      image: data.image,
      tags: Array.isArray(data.tags) ? data.tags : [],
      date: data.date,
      isPublished: true,
    };
  } catch {
    return null;
  }
}

export function getAllBlogPosts() {
  return getBlogPostSlugs()
    .map((slug) => {
      const fullPath = path.join(blogDirectory, `${slug}.mdx`);
      const source = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(source);

      return {
        slug,
        title: data.title,
        desc: data.desc,
        image: data.image,
        tags: Array.isArray(data.tags) ? data.tags : [],
        date: data.date,
        isPublished: data.isPublished === true,
      };
    })
    .filter((post) => post.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPublishedBlogPosts() {
  return getAllBlogPosts();
}
