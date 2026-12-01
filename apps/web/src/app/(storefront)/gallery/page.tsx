"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, Observer, useGSAP } from "@/lib/gsap";

const GALLERY_IMAGES = Array.from({ length: 15 }, (_, index) => ({
  src: `/gallery/gallery-${String(index + 1).padStart(2, "0")}.webp`,
  alt: "Gallery Image",
}));

const CONTENT_BLOCKS = 4;

export default function GalleryPage() {
  const root = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const containerEl = containerRef.current;
      const rootEl = root.current;
      if (!sectionEl || !containerEl || !rootEl) return;

      const media = Array.from(rootEl.querySelectorAll<HTMLElement>(".media"));
      const lines = Array.from(rootEl.querySelectorAll<HTMLElement>(".line"));

      gsap.set(lines, { yPercent: 105, visibility: "visible" });

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        media,
        { scale: 0.5, opacity: 0, clipPath: "inset(50% 50% 50% 50%)" },
        {
          scale: 1,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.out",
          stagger: { amount: 0.3, from: "random" },
        }
      ).fromTo(
        lines,
        { yPercent: 105 },
        { yPercent: 0, duration: 1.1, stagger: 0.08, ease: "tk-ease" },
        0
      );

      let observer: Observer | undefined;
      let resizeTimer: number | undefined;
      let started = false;

      const setupObserver = () => {
        observer?.kill();

        const halfX = containerEl.clientWidth / 2;
        const halfY = containerEl.clientHeight / 2;
        const wrapX = gsap.utils.wrap(-halfX, 0);
        const wrapY = gsap.utils.wrap(-halfY, 0);

        const toX = gsap.quickTo(containerEl, "x", {
          duration: 1.4,
          ease: "expo",
          modifiers: { x: gsap.utils.unitize(wrapX) },
        });
        const toY = gsap.quickTo(containerEl, "y", {
          duration: 1.4,
          ease: "expo",
          modifiers: { y: gsap.utils.unitize(wrapY) },
        });

        let x = 0;
        let y = 0;

        observer = Observer.create({
          target: sectionEl,
          type: "wheel,touch,pointer",
          dragMinimum: 3,
          preventDefault: true,
          onChangeX: (self) => {
            if (self.event.type === "wheel") x -= self.deltaX;
            else x += self.deltaX * 2;
            toX(x);
          },
          onChangeY: (self) => {
            if (self.event.type === "wheel") y -= self.deltaY;
            else y += self.deltaY * 2;
            toY(y);
          },
          onPress: () => setActive(true),
          onRelease: () => setActive(false),
          onDragStart: () => setActive(true),
          onDragEnd: () => setActive(false),
        });
      };

      setupObserver();

      const play = () => {
        if (started) return;
        started = true;
        tl.play();
      };

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(setupObserver, 500);
      };

      window.addEventListener("resize", onResize);

      if (!document.querySelector(".preloader")) play();
      else window.addEventListener("tk:preloader-done", play, { once: true });

      const fallbackTimer = window.setTimeout(play, 4500);

      return () => {
        observer?.kill();
        window.clearTimeout(resizeTimer);
        window.clearTimeout(fallbackTimer);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("tk:preloader-done", play);
      };
    },
    { scope: root }
  );

  return (
    <div className="gallery" ref={root}>
      <section
        id="gallerydrag"
        ref={sectionRef}
        className={`gallerydrag${active ? " active" : ""}`}
      >
        <div className="title-wrapper">
          <h1>
            <div className="masking-text">
              <div className="line">Glow Up </div>
            </div>
            <div className="masking-text">
              <div className="line"><span className="font-serif">Gallery</span></div>
            </div>
          </h1>
        </div>
        <div className="gallery-container" ref={containerRef}>
          {Array.from({ length: CONTENT_BLOCKS }, (_, blockIndex) => (
            <div
              key={`content-${blockIndex}`}
              className="content"
              aria-hidden={blockIndex !== 0}
            >
              {GALLERY_IMAGES.map((image, imageIndex) => (
                <div key={`img-${blockIndex}-${imageIndex}`} className="media">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={720}
                    height={720}
                    sizes="(max-width: 767.98px) 65vw, 25vw"
                    loading="eager"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
