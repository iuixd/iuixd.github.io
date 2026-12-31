import { Component, useCallback, useEffect, useState } from "react";
import Greeting from "./Greeting";
import { GREETING_CONFIG } from "./config";
import { hasSeenGreeting, isInSeason, isPreview } from "./season";

/** Drops the greeting, and only the greeting, if anything in it throws. */
class GreetingBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function GreetingGate() {
  const [preview] = useState(() => isPreview());
  const [active, setActive] = useState(() => preview || isInSeason());
  // Opens by itself on the first visit only; after that, only the visitor changes this.
  const [open, setOpen] = useState(() => preview || (isInSeason() && !hasSeenGreeting()));

  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  // A tab left open past the last day drops the button when the visitor comes back to it.
  useEffect(() => {
    if (preview) return undefined;
    const recheck = () => setActive(isInSeason());
    document.addEventListener("visibilitychange", recheck);
    return () => document.removeEventListener("visibilitychange", recheck);
  }, [preview]);

  // An open greeting is never taken away, even if its last day ends meanwhile.
  if (!active && !open) return null;

  // Imported normally, not lazily: the page must be locked from the very first render.
  return <Greeting open={open} preview={preview} onShow={show} onHide={hide} />;
}

/** New Year greeting with falling snow. Settings are in config.js. */
export default function NewYearGreeting() {
  if (!GREETING_CONFIG.enabled) return null;
  return (
    <GreetingBoundary>
      <GreetingGate />
    </GreetingBoundary>
  );
}
