"use client";

import type { ReactNode } from "react";
import { useKeenSlider } from "keen-slider/react";
import { visibleAutoplay } from "@/lib/slider-autoplay";
import "keen-slider/keen-slider.min.css";

type Props = {
  children: ReactNode;
  variant: "student" | "testimonial" | "video";
};

// Keep slider initialization and its dependencies out of the homepage component.
export default function HomeSlider({ children, variant }: Props) {
  const [sliderRef] = useKeenSlider({
    initial: 0,
    loop: true,
    ...(variant === "student" ? { mode: "snap" as const, drag: false } : {}),
    slides: { perView: 1, spacing: 16 },
    ...(variant === "student" ? {} : {
      breakpoints: {
        [variant === "video" ? "(min-width: 640px)" : "(min-width: 768px)"]: {
          slides: { perView: 2, spacing: variant === "video" ? 20 : 24 },
        },
      },
    }),
  }, [visibleAutoplay(variant === "video" ? 4000 : 2000)]);

  return <div ref={sliderRef} className={variant === "student" ? "keen-slider w-full" : "keen-slider"}>{children}</div>;
}
