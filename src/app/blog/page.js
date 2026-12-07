import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import BlogList from "@/components/blog/BlogList";
import { generateMetaData } from "@/config/Meta";
import { getPublishedBlogPosts } from "@/lib/blog";

export const metadata = generateMetaData("/blog");

export default function BlogPage() {
  const posts = getPublishedBlogPosts();

  return (
    <Container className="px-5 py-24">
      <SectionHeading subHeading="Articles" heading="Blogs" />
      <div className="mt-8">
        <BlogList posts={posts} />
      </div>
    </Container>
  );
}
