import { useCallback, useEffect, useState } from "react";

// Small wrapper around the Fullscreen API so AR sessions can go edge-to-edge —
// hiding the browser chrome makes the passthrough camera feel a lot more
// immersive on a phone. It keeps a piece of React state in sync with the
// browser's own fullscreen state (which can change from the Esc key or system
// gestures, not just our button) and gracefully no-ops where the API is absent.

interface FullscreenApi {
  isSupported: boolean;
  isFullscreen: boolean;
  toggle: () => Promise<void>;
}

export function useFullscreen(): FullscreenApi {
  const isSupported =
    typeof document !== "undefined" &&
    !!document.documentElement.requestFullscreen;

  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    () => typeof document !== "undefined" && !!document.fullscreenElement,
  );

  useEffect(() => {
    const handleChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  const toggle = useCallback(async () => {
    if (!isSupported) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      // A rejected request (e.g. not triggered by a user gesture, or blocked by
      // the browser) shouldn't crash the app — just log and leave state as-is.
      console.error("Fullscreen toggle failed:", error);
    }
  }, [isSupported]);

  return { isSupported, isFullscreen, toggle };
}
