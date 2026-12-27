import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export function animateChapterReveals(container: HTMLElement, reducedMotion: boolean) {
  if (reducedMotion) {
    gsap.set(container.querySelectorAll('[data-reveal]'), { opacity: 1, y: 0, x: 0, scale: 1 });
    return;
  }

  const elements = container.querySelectorAll<HTMLElement>('[data-reveal]');
  elements.forEach((el) => {
    const delay = Number(el.dataset.revealDelay || '0');
    gsap.fromTo(
      el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.72,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });
}
