import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";

export default function BlogContent({ post }) {
  return (
    <article className="mx-auto max-w-4xl">
      <header className="mb-8 space-y-5">
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
        <h1 className="text-4xl leading-tight font-bold lg:text-5xl">
          {post.title}
        </h1>
        <p className="text-muted-foreground text-xl">{post.desc}</p>
      </header>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
