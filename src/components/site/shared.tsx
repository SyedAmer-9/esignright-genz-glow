import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export const SIGNUP_URL = "https://app.esignright.com/account/signup";
export const CALENDAR_URL = "https://calendly.com/esignright/30min";
export const logoAsset = { url: "/assets/esignright-logo.png" };

export function IndiaFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
      <rect width="24" height="5.33" fill="currentColor" className="text-india-saffron" />
      <rect y="5.33" width="24" height="5.33" fill="white" />
      <rect y="10.67" width="24" height="5.33" fill="currentColor" className="text-india-green" />
    </svg>
  );
}

export function TopBanner() {
  return (
    <div className="sticky top-0 z-50 h-8 w-full bg-surface-2/90 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center gap-2 px-6 text-xs font-medium text-foreground/80">
        <IndiaFlag className="h-3.5 w-auto rounded-sm" />
        <span>Made in India</span>
        <span className="text-foreground/40">·</span>
        <span>Made for India</span>
      </div>
    </div>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </span>
  );
}

export function PrimaryCTA({
  children,
  href = "#demo",
  target,
  rel,
}: {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group inline-flex items-center gap-3 rounded-full bg-primary py-1.5 pl-6 pr-1.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-15px_oklch(0.16_0.02_260/0.9)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_oklch(0.16_0.02_260/0.9)] active:translate-y-0"
    >
      <span>{children}</span>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-primary transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:rotate-[-8deg]">
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

export function GhostCTA({
  children,
  href = "#signup",
  target,
  rel,
}: {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="inline-flex items-center gap-2 rounded-full border border-primary/80 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-primary transition-all hover:bg-primary hover:text-primary-foreground"
    >
      {children}
    </a>
  );
}

export function Nav() {
  return (
    <header className="sticky top-8 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2" aria-label="eSignRight home">
          <img src={logoAsset.url} alt="eSignRight" className="h-9 w-auto" />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-foreground/70 md:flex">
          {[
            { href: "/#features", label: "Features" },
            { href: "/#compliance", label: "Compliance" },
            { href: "/#pricing", label: "Pricing" },
            { href: "/#faq", label: "FAQ" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 transition-colors duration-200 hover:text-foreground"
            >
              {l.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
          <Link
            to="/blog"
            className="group relative py-1 transition-colors duration-200 hover:text-foreground"
          >
            Blog
            <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground transition-transform duration-300 ease-out group-hover:scale-x-100" />
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={SIGNUP_URL}
            className="hidden rounded-full border border-primary/80 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            Sign Up
          </a>
          <PrimaryCTA href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
            Schedule a Demo
          </PrimaryCTA>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img src={logoAsset.url} alt="eSignRight" className="h-9 w-auto" />
            </div>
            <p className="mt-4 max-w-sm text-sm text-foreground/70">
              Secure, auditable e-signatures for modern businesses. Every signature logged with
              timestamp, IP, and identity verification.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Product
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="/#features" className="hover:text-signal">Features</a></li>
              <li><a href="/#pricing" className="hover:text-signal">Pricing</a></li>
              <li><a href="/#compliance" className="hover:text-signal">Compliance</a></li>
              <li><a href="/#faq" className="hover:text-signal">FAQ</a></li>
              <li><Link to="/blog" className="hover:text-signal">Blog</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Contact
            </div>
            <ul className="mt-4 space-y-3 text-sm text-foreground/70">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                <a href="mailto:hello@esignright.com" className="hover:text-foreground">hello@esignright.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                <a href="tel:+919573438785" className="hover:text-foreground">+91 9573438785</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                <span>Greater Hyderabad, India</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <div>© 2026 eSignRight. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="https://esignright.com" className="hover:text-foreground">esignright.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
