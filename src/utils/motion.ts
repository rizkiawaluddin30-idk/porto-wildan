import type { RuntimeEngine } from '../wasm/types';

export function setupMotion(engine: RuntimeEngine): () => void {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const progressBar = document.querySelector<HTMLElement>('#scroll-progress-bar');
  let rafId: number | null = null;

  const updateProgress = (): void => {
    rafId = null;
    if (!progressBar) return;
    const progress = engine.computeScrollProgress(
      window.scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight
    );
    progressBar.style.transform = `scaleX(${progress})`;
  };

  const scheduleProgress = (): void => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(updateProgress);
  };

  updateProgress();
  window.addEventListener('scroll', scheduleProgress, { passive: true });
  window.addEventListener('resize', scheduleProgress, { passive: true });

  const revealTargets = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal]')
  );

  let observer: IntersectionObserver | null = null;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion-ready');

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.classList.remove('is-above');
          } else {
            entry.target.classList.remove('is-visible');
            entry.target.classList.toggle(
              'is-above',
              entry.boundingClientRect.top < 0
            );
          }
        }
      },
      {
        threshold: 0.15,
        rootMargin: '-72px 0px -72px 0px',
      }
    );

    for (const target of revealTargets) {
      observer.observe(target);
    }
  } else {
    for (const target of revealTargets) {
      target.classList.add('is-visible');
    }
  }

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    window.removeEventListener('scroll', scheduleProgress);
    window.removeEventListener('resize', scheduleProgress);
    observer?.disconnect();
    observer = null;
  };
}
