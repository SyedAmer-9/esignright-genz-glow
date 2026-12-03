import { createFileRoute } from "@tanstack/react-router";
import { blogPosts } from "@/data/blog";
import { BlogCard } from "@/components/site/blog-card";
import { BlogCta } from "@/components/site/blog-cta";
import { Footer, Nav, SectionLabel, TopBanner } from "@/components/site/shared";

const TITLE = "Blog | eSignRight";
const DESCRIPTION =
  "Practical guides on e-signatures and digital signatures in India: legal validity, audit trails, HR workflows and how to choose the right tool.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.esignright.in/blog" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.esignright.in/blog" }],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBanner />
      <Nav />
      <main>
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <SectionLabel>Blog</SectionLabel>
            <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">The eSignRight blog</h1>
            <p className="mt-4 text-foreground/70">
              Practical reads on digital signatures in India, compliance and getting documents signed faster.
            </p>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <section className="mx-auto max-w-5xl px-6 py-20">
          <BlogCta />
        </section>
      </main>
      <Footer />
    </div>
  );
}
