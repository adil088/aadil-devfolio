import { Link } from "next-view-transitions";

import ArrowLeft from "@/svgs/ArrowLeft";

export default function BackButton() {
  return (
    <Link
      href="/blog"
      className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm"
    >
      <ArrowLeft className="size-4" />
      Back to Blogs
    </Link>
  );
}
