import { notFound } from "next/navigation";

import BackButton from "@/components/blog/BackButton";
import BlogContent from "@/components/blog/BlogContent";
import Container from "@/components/common/Container";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/lib/blog";

export async function generateStaticParams() {
  return getBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) return { title: "Blog Not Found" };

  return {
    title: post.title,
    description: post.desc,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  return (
    <Container className="max-w-4xl px-5 py-24">
      <div className="mb-8">
        <BackButton />
      </div>
      <BlogContent post={post} />
    </Container>
  );
}
