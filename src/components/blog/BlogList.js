import BlogCard from "./BlogCard";

export default function BlogList({ posts }) {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">No blog posts found.</p>;
  }

  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
