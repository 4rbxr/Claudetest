"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ------------------------------------------------------------------ */
/*  useInView – triggers once when element enters viewport             */
/* ------------------------------------------------------------------ */
export function useInView<T extends HTMLElement>(
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px"
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}

/* ------------------------------------------------------------------ */
/*  Reveal – fade + translate wrapper                                  */
/* ------------------------------------------------------------------ */
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 700,
  distance = 40,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  const translateMap = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translate(0)" : translateMap[direction],
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Reveal3D – perspective + 3D rotation entrance                      */
/* ------------------------------------------------------------------ */
interface Reveal3DProps {
  children: React.ReactNode;
  className?: string;
  rotateX?: number;
  rotateY?: number;
  delay?: number;
  duration?: number;
  scale?: number;
}

export function Reveal3D({
  children,
  className = "",
  rotateX = 12,
  rotateY = 0,
  delay = 0,
  duration = 900,
  scale = 0.92,
}: Reveal3DProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div style={{ perspective: "1200px" }}>
      <div
        ref={ref}
        className={className}
        style={{
          opacity: inView ? 1 : 0,
          transform: inView
            ? "rotateX(0) rotateY(0) scale(1)"
            : `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
          transition: `all ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
          transformOrigin: "center center",
          willChange: "opacity, transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TiltCard – interactive 3D tilt on hover                            */
/* ------------------------------------------------------------------ */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  glareOpacity = 0.08,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("rotateX(0) rotateY(0)");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * maxTilt * 2;
      const rotX = (0.5 - y) * maxTilt * 2;
      setTransform(`rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`);
      setGlare({ x: x * 100, y: y * 100, opacity: glareOpacity });
    },
    [maxTilt, glareOpacity]
  );

  const handleLeave = useCallback(() => {
    setTransform("rotateX(0) rotateY(0) scale(1)");
    setGlare({ x: 50, y: 50, opacity: 0 });
  }, []);

  return (
    <div style={{ perspective: "1000px" }}>
      <div
        ref={cardRef}
        className={className}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform,
          transition: "transform 0.15s ease-out",
          willChange: "transform",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {children}
        {/* Glare overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 60%)`,
            transition: "opacity 0.15s ease-out",
            borderRadius: "inherit",
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ParallaxSection – slow-moving background on scroll                 */
/* ------------------------------------------------------------------ */
interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // 0.1 – 0.5 recommended
}

export function ParallaxSection({ children, className = "", speed = 0.3 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const viewCentre = window.innerHeight / 2;
      setOffset((centre - viewCentre) * speed * -1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <div
        style={{
          transform: `translateY(${offset}px)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  StaggerChildren – staggers Reveal for a list of items              */
/* ------------------------------------------------------------------ */
interface StaggerProps {
  children: React.ReactNode[];
  className?: string;
  staggerMs?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function StaggerChildren({
  children,
  className = "",
  staggerMs = 120,
  direction = "up",
}: StaggerProps) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * staggerMs} direction={direction}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CountUp – animated counter                                         */
/* ------------------------------------------------------------------ */
interface CountUpProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
  className = "",
}: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}
