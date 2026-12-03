import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { CALENDAR_URL, SIGNUP_URL } from "@/components/site/shared";

function key(url: string): string | null {
  try {
    const u = new URL(url, window.location.href);
    return u.origin + u.pathname.replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function useCtaTracking() {
  useEffect(() => {
    const signup = key(SIGNUP_URL);
    const demo = key(CALENDAR_URL);
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const k = key(a.getAttribute("href") ?? "");
      const name = k === signup ? "signup_click" : k === demo ? "demo_click" : null;
      if (!name) return;
      const section = a.parentElement?.closest("[id]")?.id || "none";
      trackEvent(name, {
        link_text: (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60),
        page_path: window.location.pathname,
        section,
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}
