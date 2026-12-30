import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

let isRegistered = false;

export function registerGsap() {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  isRegistered = true;
}

export const MOTION_QUERIES = {
  desktop: "(min-width: 1025px) and (prefers-reduced-motion: no-preference)",
  tabletUp: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export const EASE = {
  editorialOut: "power3.out",
  editorialInOut: "power3.inOut",
  smoothOut: "power2.out",
  smoothInOut: "power2.inOut",
} as const;

export { gsap, ScrollTrigger };
