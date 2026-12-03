import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { formatPostDate, getPost, type BlogPost } from "@/data/blog";
import { BlogCard } from "@/components/site/blog-card";
import { BlogCta } from "@/components/site/blog-cta";
import { Footer, Nav, TopBanner } from "@/components/site/shared";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) {
      return {
        meta: [
          { title: "Article not found | eSignRight Blog" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: [
        { title: `${post.title} | eSignRight Blog` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: post.date,
            author: { "@type": "Organization", name: "eSignRight" },
            publisher: { "@type": "Organization", name: "eSignRight" },
          }),
        },
      ],
    };
  },
  component: BlogPostPage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleNotFound,
});

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBanner />
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function ArticleNotFound() {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold md:text-4xl">Article not found</h1>
        <p className="mt-4 text-foreground/70">This article does not exist or has moved.</p>
        <Link to="/blog" className="mt-8 inline-block font-semibold text-signal hover:underline">
          Back to the blog
        </Link>
      </div>
    </Shell>
  );
}

function Block({ block }: { block: BlogPost["body"][number] }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-12 text-2xl font-semibold leading-snug md:text-3xl">{block.text}</h2>;
    case "p":
      return <p className="mt-5 text-lg leading-relaxed text-foreground/80">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-lg leading-relaxed text-foreground/80">
              <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-signal/10 text-signal ring-1 ring-signal/20">
                <Check className="h-4 w-4" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <div className="mt-10 rounded-2xl border border-signal/20 bg-signal/[0.05] p-5 text-sm leading-relaxed text-foreground/75">
          {block.text}
        </div>
      );
  }
}

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const related = post.related.map(getPost).filter((p): p is BlogPost => p !== undefined);
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          All articles
        </Link>
        <div className="mt-8">
          <span className="rounded-full bg-signal/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-signal">
            {post.category}
          </span>
        </div>
        <h1 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">{post.title}</h1>
        <p className="mt-5 text-sm text-muted-foreground">
          {`${formatPostDate(post.date)} · ${post.readMinutes} min read · By the eSignRight team`}
        </p>
        {post.body.map((block, i) => (
          <Block key={i} block={block} />
        ))}
        <div className="mt-16">
          <BlogCta />
        </div>
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-semibold">Keep reading</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}
      </article>
    </Shell>
  );
}
