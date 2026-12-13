'use client';

import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * Lenis smooth scroll + GSAP ScrollTrigger.
 * The app renders cards/tabs dynamically, so a MutationObserver picks up new
 * `[data-words]` headings and `[data-card]` cards and animates them as they appear.
 */
export function MotionProvider() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({lerp: 0.1, smoothWheel: true});
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const seen = new WeakSet<Element>();

    const scan = () => {
      let added = false;
      document.querySelectorAll<HTMLElement>('[data-words]').forEach((h) => {
        if (seen.has(h)) return;
        seen.add(h);
        added = true;
        const inner = h.querySelectorAll<HTMLElement>('.wi');
        if (!inner.length) return;
        gsap.set(inner, {yPercent: 110});
        ScrollTrigger.create({
          trigger: h,
          start: 'top 92%',
          once: true,
          onEnter: () =>
            gsap.to(inner, {yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.05}),
        });
      });

      const fresh: HTMLElement[] = [];
      document.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => {
        if (seen.has(c)) return;
        seen.add(c);
        fresh.push(c);
      });
      if (fresh.length) {
        added = true;
        gsap.set(fresh, {opacity: 0, y: 36, scale: 0.97});
        ScrollTrigger.batch(fresh, {
          start: 'top 94%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: 'power3.out',
              stagger: 0.08,
              clearProps: 'transform,opacity',
            }),
        });
      }
      return added;
    };

    scan();
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (scan()) ScrollTrigger.refresh();
      });
    });
    mo.observe(document.body, {childList: true, subtree: true});

    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
