"use client";

import { useEffect, useRef } from "react";
import VanillaTilt, { type HTMLVanillaTiltElement } from "vanilla-tilt";

export default function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement & HTMLVanillaTiltElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        window.innerWidth >= 1000 && VanillaTilt.init(el, { max: 12, glare: true, "max-glare": 0.35, scale: 1.03, reverse: true });

        return () => {
            el.vanillaTilt?.destroy();
            // destroy() leaves the glare layer in the DOM; remove it so re-inits
            // (StrictMode, HMR) don't stack duplicate glare layers.
            el.querySelector(":scope > .js-tilt-glare")?.remove();
        };
    }, []);

    return <div ref={ref} className={`relative overflow-hidden rounded-xl ${className}`}>{children}</div>;
}
