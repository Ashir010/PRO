"use client";

import { useLayoutEffect } from "react";

export function StartAtTop() {
  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType(
      "navigation",
    )[0] as PerformanceNavigationTiming | undefined;

    if (navigation?.type === "back_forward") return;

    if (location.hash) {
      history.replaceState(
        history.state,
        "",
        `${location.pathname}${location.search}`,
      );
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return null;
}
