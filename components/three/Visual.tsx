"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, Component, ReactNode } from "react";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Visual({
  index,
  skin = false,
}: {
  index: number;
  skin?: boolean;
}) {
  const el = useRef<HTMLDivElement>(null);
  const [active, set] = useState(false),
    [ready, loaded] = useState(false),
    [available, enable] = useState(false);
  const [laserVisible, setLaserVisible] = useState(true),
    [finished, setFinished] = useState(false);
  useEffect(() => {
    if (skin) return;
    const fade = window.setTimeout(() => setLaserVisible(false), 3000);
    const stop = window.setTimeout(() => setFinished(true), 5200);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(stop);
    };
  }, [skin]);
  useEffect(() => {
    const node = el.current!,
      mq = matchMedia("(prefers-reduced-motion: reduce)");
    const test = document.createElement("canvas").getContext("webgl2");
    if (!test) return;
    test.getExtension("WEBGL_lose_context")?.loseContext();
    const observer = new IntersectionObserver(
      ([entry]) => {
        set(entry.isIntersecting);
        if (entry.isIntersecting) enable(true);
      },
      { rootMargin: "60px" },
    );
    function motion() {
      observer.disconnect();
      if (mq.matches) {
        enable(false);
        loaded(false);
      } else observer.observe(node);
    }
    motion();
    mq.addEventListener("change", motion);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", motion);
    };
  }, []);
  return (
    <div
      ref={el}
      className={skin || laserVisible ? "visual" : "visual visual-fade"}
      aria-hidden="true"
    >
      {!finished &&
        !ready &&
        (skin ? (
          <div className="plates">
            <i />
            <i />
            <i />
          </div>
        ) : (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M32 42 C-25 85 65 70 106 20"
              stroke="#ff3939"
              fill="none"
              strokeWidth=".18"
            />
          </svg>
        ))}
      {available && !finished && (
        <Boundary>
          <Scene {...{ active: active && laserVisible, skin, index, loaded }} />
        </Boundary>
      )}
    </div>
  );
}
