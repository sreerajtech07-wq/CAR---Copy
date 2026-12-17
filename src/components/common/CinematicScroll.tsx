import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const CinematicScroll: React.FC = () => {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animatedSections = new WeakSet<HTMLElement>();
    const context = gsap.context(() => {}, main);
    let rafId: number | null = null;

    const scanAndAnimate = () => {
      const sections = gsap.utils
        .toArray<HTMLElement>("main > section:not(#hero, #trust, #detailing)")
        .filter((s) => !animatedSections.has(s));

      if (sections.length === 0) return;

      // Batch all DOM/style reads before issuing any GSAP writes to avoid forced reflows
      const plans = sections.map((section) => {
        animatedSections.add(section);
        const content = Array.from(section.children).find((child) => {
          const position = window.getComputedStyle(child as HTMLElement).position;
          return position !== "absolute" && position !== "fixed";
        }) as HTMLElement | undefined;

        const groups = content
          ? Array.from(content.children).filter((child) => {
              return window.getComputedStyle(child as HTMLElement).position !== "absolute";
            })
          : [];

        const images = gsap.utils.toArray<HTMLImageElement>(section.querySelectorAll("img"));
        return { section, groups, images };
      });

      context.add(() => {
        plans.forEach(({ section, groups, images }) => {
          if (groups.length > 0) {
            gsap.from(groups, {
              y: 32,
              autoAlpha: 0,
              immediateRender: false,
              duration: 0.8,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            });
          }

          if (images.length > 0) {
            gsap.fromTo(
              images,
              { scale: 1.035 },
              {
                scale: 1,
                duration: 1.1,
                stagger: 0.04,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 82%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          }
        });
      });

      ScrollTrigger.refresh();
    };

    const scheduleScan = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        scanAndAnimate();
      });
    };

    scheduleScan();

    const observer = new MutationObserver(() => {
      scheduleScan();
    });
    observer.observe(main, { childList: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      context.revert();
    };
  }, []);

  return null;
};
