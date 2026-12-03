<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Shared site chrome (Nav, Footer, CTAs, URLs) lives in src/components/site/shared.tsx so landing and blog pages stay identical.
- Blog content is static data in src/data/blog.ts; routes read it via getPost, no database.
- When adding a blog post to src/data/blog.ts, also add its URL to public/sitemap.xml using the canonical www domain https://www.esignright.in (canonical/og:url use it too).
- GA4 CTA events (signup_click, demo_click) come from one capture-phase document click listener (src/hooks/use-cta-tracking.ts, mounted in RootShell) matching hrefs to SIGNUP_URL/CALENDAR_URL; why: covers every CTA instance without per-button code.
