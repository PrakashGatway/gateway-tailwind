// Pause sliders outside the viewport and when the tab is hidden.
export function visibleAutoplay(delay: number) {
  return (slider: any) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let hovered = false;
    let observer: IntersectionObserver | undefined;
    let media: MediaQueryList | undefined;
    const stop = () => { if (timer) clearTimeout(timer); timer = undefined; };
    const schedule = () => {
      stop();
      if (visible && !hovered && !document.hidden && !media?.matches) {
        timer = setTimeout(() => slider.next(), delay);
      }
    };
    const enter = () => { hovered = true; stop(); };
    const leave = () => { hovered = false; schedule(); };
    slider.on("created", () => {
      media = window.matchMedia("(prefers-reduced-motion: reduce)");
      slider.container.addEventListener("mouseenter", enter);
      slider.container.addEventListener("mouseleave", leave);
      document.addEventListener("visibilitychange", schedule);
      media.addEventListener("change", schedule);
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          schedule();
        }, { threshold: 0.15 });
        observer.observe(slider.container);
      } else {
        visible = true;
        schedule();
      }
    });
    slider.on("animationEnded", schedule);
    slider.on("dragStarted", stop);
    slider.on("updated", schedule);
    slider.on("destroyed", () => {
      stop();
      observer?.disconnect();
      slider.container.removeEventListener("mouseenter", enter);
      slider.container.removeEventListener("mouseleave", leave);
      document.removeEventListener("visibilitychange", schedule);
      media?.removeEventListener("change", schedule);
    });
  };
}
