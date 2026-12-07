import { Link } from "next-view-transitions";
import Image from "next/image";

import { Badge } from "../ui/badge";

export default function BlogCard({ post }) {
  const formattedDate = new Date(`${post.date}T00:00:00Z`).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  );

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-5 rounded-xl border p-4 transition-colors hover:bg-muted/40 sm:grid-cols-[220px_1fr]"
    >
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="220px"
          className="object-cover"
        />
      </div>
      <div className="space-y-3">
        <h3 className="text-xl font-semibold group-hover:text-primary">
          {post.title}
        </h3>
        <p className="text-muted-foreground line-clamp-2 text-sm">
          {post.desc}
        </p>
        <p className="text-muted-foreground text-xs">{formattedDate}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
