/* One shared Lenis instance, so any component can ask for a smooth scroll. */

let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function scrollToTarget(target) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.15 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}
