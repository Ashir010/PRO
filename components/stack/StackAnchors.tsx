"use client";

import { useEffect } from "react";

/**
 * Anchor navigation that scrolls without leaving temporary fragments in URLs.
 *
 * With CSS `position: sticky`, every already-pinned panel sits at the viewport
 * top, so its `getBoundingClientRect()` reads as "in view" and native hash /
 * scrollIntoView navigation refuses to scroll to it. We instead scroll to the
 * target's flow position, then remove the fragment so navigation does not
 * leave temporary tags in the address bar.
 */
export function StackAnchors() {
  useEffect(() => {
    const headerH = () =>
      parseInt(
        getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
        10,
      ) || 60;

    // Sticky elements report their pinned position, so calculate their
    // position in the normal flow from the stack container instead.
    const targetTop = (el: HTMLElement) => {
      const slots = Array.from(
        document.querySelectorAll<HTMLElement>(".stack-slot"),
      );
      const idx = slots.indexOf(el);
      const stack = el.parentElement;
      if (idx !== -1 && stack && getComputedStyle(el).position === "sticky") {
        const stackTop = stack.getBoundingClientRect().top + window.scrollY;
        const precedingHeight = slots
          .slice(0, idx)
          .reduce((height, slot) => height + slot.offsetHeight, 0);
        return stackTop + precedingHeight;
      }
      return el.getBoundingClientRect().top + window.scrollY;
    };

    // Instant jump: the stack spans many viewports, so a smooth animation would
    // be a long, sluggish crawl. A direct jump to the panel's docked position is
    // the expected "go to section" behaviour.
    const scrollToId = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return false;
      window.scrollTo({
        top: Math.max(0, targetTop(el) - headerH() - 4),
        behavior: "auto",
      });
      return true;
    };

    const clearFragment = () => {
      history.replaceState(
        history.state,
        "",
        `${location.pathname}${location.search}`,
      );
    };

    // Capture before Next.js <Link> so it cannot add the fragment back.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]');
      if (a?.getAttribute("target") && a.getAttribute("target") !== "_self")
        return;
      const href = a?.getAttribute("href") ?? "";
      if (href.length < 2) return;
      const id = decodeURIComponent(href.slice(1));
      if (document.getElementById(id)) {
        e.preventDefault();
        e.stopPropagation();
        scrollToId(id);
        clearFragment();
      }
    };

    const onHash = () => {
      if (location.hash.length <= 1) return;
      scrollToId(decodeURIComponent(location.hash.slice(1)));
      clearFragment();
    };

    document.addEventListener("click", onClick, true); // capture
    window.addEventListener("hashchange", onHash);
    // Honour an initial fragment once layout has settled, then clean the URL.
    if (location.hash.length > 1) {
      const id = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => {
        scrollToId(id);
        clearFragment();
      });
    }

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return null;
}
