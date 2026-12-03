import { CALENDAR_URL, SIGNUP_URL, GhostCTA, PrimaryCTA } from "@/components/site/shared";

export function BlogCta() {
  return (
    <div className="rounded-3xl bg-hero-blue p-8 text-center md:p-10">
      <h2 className="text-2xl font-semibold md:text-3xl">Try eSignRight on your next document.</h2>
      <p className="mt-3 text-foreground/70">
        The Free plan includes the full audit trail on every document.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <PrimaryCTA href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
          Schedule a Demo
        </PrimaryCTA>
        <GhostCTA href={SIGNUP_URL}>Sign up free</GhostCTA>
      </div>
    </div>
  );
}
