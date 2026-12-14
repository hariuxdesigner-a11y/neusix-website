"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Inertial smooth scrolling (Lenis), as on abridge.com. Native scroll position is kept, so sticky
 *  sections, anchors and the back button behave normally. Off for reduced motion and touch screens. */
export function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // In-page anchor links (#capabilities, /#capabilities on the home page…): glide to the target and land
  // with its top just under the header. Sections above can change height while the page scrolls past them
  // (images loading, reveal animations), so the position is re-measured at the end and corrected.
  useEffect(() => {
    const gap = 24;
    const targetY = (el: HTMLElement) => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 80;
      return el.getBoundingClientRect().top + window.scrollY - header - gap;
    };
    const go = (el: HTMLElement) => {
      const settle = () => {
        const y = targetY(el);
        if (Math.abs(y - window.scrollY) > 2) {
          if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
          else window.scrollTo({ top: y, behavior: "auto" });
        }
      };
      if (window.__lenis) {
        window.__lenis.scrollTo(targetY(el), { duration: 1.1, onComplete: () => { settle(); setTimeout(settle, 250); } });
      } else {
        window.scrollTo({ top: targetY(el), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        const done = () => { settle(); setTimeout(settle, 250); };
        if ("onscrollend" in window) window.addEventListener("scrollend", done, { once: true });
        else setTimeout(done, 900);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash || url.hash === "#") return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el || url.hash.startsWith("#profile-")) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      go(el);
    };
    document.addEventListener("click", onClick, true);
    // arriving from another page with a hash (e.g. /#capabilities from the services page)
    if (window.location.hash && !window.location.hash.startsWith("#profile-")) {
      const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (el) setTimeout(() => go(el), 120);
    }
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  // new page → start at the top immediately (no smooth glide)
  useEffect(() => {
    if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
