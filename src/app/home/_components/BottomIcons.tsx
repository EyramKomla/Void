"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type Icon = { id: string; label: string; src: StaticImageData; size: number; href?: string };

/**
 * Horizontal snap scroller showing three icons at a time. Only the centered icon
 * is interactive; the others are dimmed and ignore clicks. One slot of padding on
 * each side lets the first and last icons reach the center.
 */
export default function BottomIcons({ icons }: { icons: Icon[] }) {
    const scroller = useRef<HTMLDivElement>(null);
    const mid = Math.floor(icons.length / 2);
    const [active, setActive] = useState(mid);

    const slotWidth = () => (scroller.current?.clientWidth ?? 0) / 3;

    const scrollBehavior = (): ScrollBehavior =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    const step = (dir: 1 | -1) =>
        scroller.current?.scrollBy({ left: dir * slotWidth(), behavior: scrollBehavior() });

    // Start with the middle icon centered.
    useEffect(() => {
        const el = scroller.current;
        if (el) el.scrollLeft = mid * slotWidth();
    }, [mid]);

    // Vertical mouse wheel scrolls the strip, but only while it can still move in that
    // direction, so page scrolling is never trapped at the ends. Needs a non-passive listener.
    useEffect(() => {
        const el = scroller.current;
        if (!el) return;
        let locked = false;
        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // horizontal input scrolls natively
            const dir = e.deltaY > 0 ? 1 : -1;
            const max = el.scrollWidth - el.clientWidth;
            const canMove = dir > 0 ? el.scrollLeft < max - 1 : el.scrollLeft > 1;
            if (!canMove) return;
            e.preventDefault();
            if (locked) return;
            locked = true;
            el.scrollBy({ left: dir * (el.clientWidth / 3), behavior: scrollBehavior() });
            setTimeout(() => (locked = false), 350);
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, []);

    const onScroll = () => {
        const el = scroller.current;
        if (!el) return;
        const index = Math.min(icons.length - 1, Math.max(0, Math.round(el.scrollLeft / slotWidth())));
        if (index !== active) setActive(index);
    };

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
        }
    };

    return (
        <div
            ref={scroller}
            role="region"
            aria-label="Navigation icons"
            tabIndex={0}
            onScroll={onScroll}
            onKeyDown={onKeyDown}
            className="max-w-full w-[calc(var(--slot)*3)] [--slot:120px] md:[--slot:150px] snap-x snap-mandatory overflow-x-auto rounded-3xl bg-black/30 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
            <ul className="flex w-max px-[var(--slot)]">
                {icons.map((icon, i) => {
                    const isActive = i === active;
                    const image = (
                        <Image src={icon.src} alt="" width={icon.size} height={icon.size} className="w-25 md:w-30" />
                    );
                    const itemClass = `block transition-[opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                        isActive ? "cursor-pointer hover:scale-105 active:scale-95" : "pointer-events-none opacity-45"
                    }`;

                    return (
                        <li
                            key={icon.id}
                            aria-hidden={!isActive}
                            className="flex w-[var(--slot)] shrink-0 snap-center justify-center py-4"
                        >
                            {icon.href ? (
                                <Link href={icon.href} aria-label={icon.label} tabIndex={isActive ? 0 : -1} className={itemClass}>
                                    {image}
                                </Link>
                            ) : (
                                <button type="button" aria-label={icon.label} tabIndex={isActive ? 0 : -1} className={itemClass}>
                                    {image}
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
