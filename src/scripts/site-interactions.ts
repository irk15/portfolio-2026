import Lenis from 'lenis';
import gsap from 'gsap';

let cleanupFn: (() => void) | null = null;

export function initSiteInteractions() {
  cleanupFn?.();
  cleanupFn = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let lenis: Lenis | null = null;
  let tickerCallback: ((time: number) => void) | null = null;
  const cleanups: Array<() => void> = [];

  if (!prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    tickerCallback = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Lightweight IntersectionObserver reveal (zero layout thrash, keeps opacity 1)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { y: 14 },
              { y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' }
            );
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
  }

  // Desktop-only magnetic buttons + context-aware cursor

  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      const onMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        btn.style.transform = '';
      };
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        btn.removeEventListener('mousemove', onMove);
        btn.removeEventListener('mouseleave', onLeave);
      });
    });

    const cursor = document.querySelector<HTMLElement>('[data-custom-cursor]');
    const cursorLabel = cursor?.querySelector<HTMLElement>('[data-cursor-label]');
    if (cursor && cursorLabel) {
      let cx = -100;
      let cy = -100;
      let tx = -100;
      let ty = -100;
      let cursorRaf = 0;

      const moveCursor = (e: MouseEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor-text]');
        if (target) {
          cursor.dataset.mode = 'label';
          cursorLabel.textContent = target.dataset.cursorText || 'VIEW';
        } else {
          cursor.dataset.mode = '';
          cursorLabel.textContent = '';
        }
        cursor.style.opacity = '1';
      };

      const hideCursor = () => {
        cursor.style.opacity = '0';
      };

      const tick = () => {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        cursorRaf = requestAnimationFrame(tick);
      };

      window.addEventListener('mousemove', moveCursor, { passive: true });
      document.addEventListener('mouseleave', hideCursor);
      cursorRaf = requestAnimationFrame(tick);

      cleanups.push(() => {
        cancelAnimationFrame(cursorRaf);
        window.removeEventListener('mousemove', moveCursor);
        document.removeEventListener('mouseleave', hideCursor);
      });
    }
  }

  cleanupFn = () => {
    cleanups.forEach((fn) => fn());
    if (tickerCallback) gsap.ticker.remove(tickerCallback);
    lenis?.destroy();
  };
}
