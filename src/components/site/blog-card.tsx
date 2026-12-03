import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { formatPostDate, type BlogPost } from "@/data/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_oklch(0.4_0.15_258/0.35)]"
    >
      <span className="self-start rounded-full bg-signal/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-signal">
        {post.category}
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{post.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground/70">{post.excerpt}</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <span className="text-xs text-muted-foreground">
          {formatPostDate(post.date)} · {post.readMinutes} min read
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-signal">
          Read
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
