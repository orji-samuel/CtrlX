import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "motion/react";

function ScrollReveal() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const elements = document.querySelectorAll(`
      main section,
      main section article,
      main section .grid > a,
      main section .grid > div
    `);

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.add("scroll-reveal");

      if (element.parentElement?.classList.contains("grid")) {
        const index = Array.from(
          element.parentElement.children
        ).indexOf(element);

        element.style.setProperty(
          "--reveal-delay",
          `${Math.min(index, 5) * 110}ms`
        );

        element.classList.add("scroll-card");
      }

      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove(
          "scroll-reveal",
          "is-visible",
          "scroll-card"
        );

        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname, prefersReducedMotion]);

  return null;
}

export default ScrollReveal;