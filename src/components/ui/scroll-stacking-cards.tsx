/**
 * Project Deck. Designed & built by Aakash Mehra (21st.dev "Scroll Stacking Cards").
 * Adapted for LocalWeb Partners: dark ground, visible category chips, translated labels,
 * an optional closing call-to-action card, and framer-motion instead of motion/react.
 *
 * A scroll-dealt deck of websites. Each card is a whole site, its live front page edge to edge. As
 * you scroll, the next card rises from below leaning toward you in 3D and out of focus, and flattens and
 * sharpens as it lands in the middle of the window; the cards beneath lean back a touch, sink back
 * and dim. The bottom-right corner of each card is cut away to hold the visit button.
 */
import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  /** One sentence for screen readers: what the site is. */
  summary: string;
  url: string;
  /** Short address shown on the button when the real one is long. */
  display?: string;
  /** A screenshot of the site, ideally 16:9 or 16:10. */
  image: string;
  /** The arrow's colour, from the site's own brand. */
  accent: string;
  /** Small chips shown on the card. */
  category?: string;
  place?: string;
};

export type DeckLabels = {
  visit: string;
  newTab: string;
  homepage: (host: string) => string;
  region: string;
};

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type ProjectDeckProps = {
  projects: Project[];
  /** The page ground; the cut-out corner that holds the visit button is filled with it. */
  ground?: string;
  labels: DeckLabels;
  /** Optional last card (e.g. a call to action), dealt after the projects. */
  finale?: ReactNode;
  className?: string;
};

export function ProjectDeck({ projects, ground = "#121212", labels, finale, className }: ProjectDeckProps) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length + (finale ? 1 : 0);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });
  // a light, critically damped smoothing: it follows the wheel closely and never overshoots
  const progress = useSpring(scrollYProgress, { stiffness: 380, damping: 48, mass: 0.35 });

  return (
    <MotionConfig reducedMotion="user">
      {/* one screen of scroll per card; the stage stays pinned while they are dealt onto it */}
      <section ref={deck} className={cn("relative w-full", className)} style={{ height: `${Math.max(1, count) * 100}svh` }} aria-label={labels.region}>
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-5 pt-16 [perspective:1800px] sm:px-10 lg:px-14">
          {projects.map((p, i) => (
            <Card key={p.url} i={i} count={count} progress={progress} still={reduce}>
              <ProjectFace p={p} i={i} ground={ground} labels={labels} />
            </Card>
          ))}
          {finale && (
            <Card i={projects.length} count={count} progress={progress} still={reduce}>
              {finale}
            </Card>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72; // share of each card's screen spent arriving; the rest it rests in place

/** How far card `j` has arrived (0 below the window, 1 landed) at deck progress `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function Card({ i, count, progress, still, children }: {
  i: number; count: number; progress: MotionValue<number>; still: boolean; children: ReactNode;
}) {
  // cards now lying on top of this one, counted smoothly
  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };
  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`); // covered cards lift so their edges show
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5);
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05);
  const filter = useTransform(progress, (v) => `blur(${((1 - arrived(i, v, count)) ** 2 * 12 + above(v) * 1.1).toFixed(2)}px)`);
  const dim = useTransform(progress, (v) => above(v) * 0.22);
  // reduced motion: no travel, each card simply appears in place when its turn comes
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"));

  return (
    <motion.div
      className="col-start-1 row-start-1 mt-[4svh] w-[min(100%,calc(78svh*16/10),1320px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{ zIndex: i + 1, ...(still ? { y: stillY } : { y, rotateX, scale, filter }) }}
    >
      <div className="relative overflow-hidden rounded-[24px] shadow-[0_50px_90px_-35px_rgba(0,0,0,0.85)]" style={{ border: "1px solid hsl(0 0% 88% / 0.1)" }}>
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: still ? 0 : dim }} />
      </div>
    </motion.div>
  );
}

function ProjectFace({ p, i, ground, labels }: { p: Project; i: number; ground: string; labels: DeckLabels }) {
  return (
    <article aria-label={`${p.name} : ${p.summary}`} style={{ background: ground }}>
      {/* the whole site, edge to edge */}
      <img
        src={p.image}
        alt={labels.homepage(host(p.url))}
        loading={i < 2 ? "eager" : "lazy"}
        decoding="async"
        className="block aspect-[16/10] w-full object-cover object-top max-sm:aspect-[4/5]"
      />
      {(p.category || p.place) && (
        <div className="absolute bottom-4 left-4 z-10 flex max-w-[55%] flex-wrap gap-2 sm:bottom-6 sm:left-6">
          {p.category && (
            <span className="rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-md" style={{ background: "hsl(0 0% 4% / 0.7)", color: "hsl(var(--accent-teal))" }}>
              {p.category}
            </span>
          )}
          {p.place && (
            <span className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md max-sm:hidden" style={{ background: "hsl(0 0% 4% / 0.7)", color: "hsl(var(--silver))" }}>
              <MapPin size={12} aria-hidden="true" />
              {p.place}
            </span>
          )}
        </div>
      )}
      <Visit p={p} ground={ground} labels={labels} />
    </article>
  );
}

/** The visit button, set into a corner cut out of the card. */
function Visit({ p, ground, labels }: { p: Project; ground: string; labels: DeckLabels }) {
  const R = 18;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );
  return (
    <div className="absolute bottom-0 right-0 z-10">
      <div className="absolute bottom-full right-0">{corner}</div>
      <div className="absolute bottom-0 right-full">{corner}</div>
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${labels.visit} ${p.name} : ${host(p.url)} (${labels.newTab})`}
        className="group flex items-center gap-4 rounded-tl-[20px] py-3 pl-5 pr-1 outline-none sm:gap-5 sm:py-4 sm:pl-7"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-semibold tracking-[-0.015em] sm:text-[19px]" style={{ color: "hsl(var(--silver))" }}>{p.name}</span>
          <span className="text-[13px] underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[15px]" style={{ color: "hsl(var(--silver) / 0.65)" }}>
            {p.display ?? host(p.url)}
          </span>
        </span>
        <span
          className="grid size-11 place-items-center rounded-full text-white ring-1 ring-white/15 transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 sm:size-[52px]"
          style={{ background: p.accent, outlineColor: "hsl(var(--accent-teal))" }}
        >
          <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  );
}
