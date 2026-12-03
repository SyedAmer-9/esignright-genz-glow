import { Link } from "@tanstack/react-router";
import { Footer, Nav, TopBanner } from "@/components/site/shared";

export function ArticleNotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBanner />
      <Nav />
      <main>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold md:text-4xl">Article not found</h1>
        <p className="mt-4 text-foreground/70">This article does not exist or has moved.</p>
        <Link to="/blog" className="mt-8 inline-block font-semibold text-signal hover:underline">
          Back to the blog
        </Link>
      </div>
    </main>
      <Footer />
    </div>
  );
}

