"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Ingredient = {
  name: string;
  image: string;
  key: string;
};

function IngredientCard({ ingredient }: { ingredient: Ingredient }) {
  return (
    <li className="ingredients__card">
      <div className="ingredients__card-content">
        <div className="img-wrapper">
          <div className="media-img n-a">
            <img src={ingredient.image} alt={ingredient.name} decoding="async" draggable={false} />
          </div>
        </div>
        <p>{ingredient.name}</p>
      </div>
    </li>
  );
}

export default function ProvenMarquee({ cards }: { cards: Ingredient[] }) {
  const root = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLUListElement>(null);
  const reverse = useRef<HTMLUListElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const firstEl = first.current;
      const reverseEl = reverse.current;
      if (!firstEl || !reverseEl) return;

      let offset = 0;
      let isMobile = false;
      let toFirstX: ReturnType<typeof gsap.quickTo> | undefined;
      let toFirstY: ReturnType<typeof gsap.quickTo> | undefined;
      let toReverseY: ReturnType<typeof gsap.quickTo> | undefined;
      let resizeTimer = 0;

      const setup = () => {
        toFirstX?.tween.kill();
        toFirstY?.tween.kill();
        toReverseY?.tween.kill();
        toFirstX = toFirstY = toReverseY = undefined;

        isMobile = window.innerWidth < 768;

        if (isMobile) {
          const half = firstEl.scrollWidth / 2;
          const wrap = gsap.utils.wrap(-half, 0);
          toFirstX = gsap.quickTo(firstEl, "x", {
            duration: 0.5,
            ease: "power3",
            modifiers: { x: gsap.utils.unitize(wrap) },
          });
          gsap.set(firstEl, { y: 0 });
        } else {
          const half = firstEl.clientHeight / 2;
          const wrap = gsap.utils.wrap(-half, 0);
          toFirstY = gsap.quickTo(firstEl, "y", {
            duration: 0.5,
            ease: "power3",
            modifiers: { y: gsap.utils.unitize(wrap) },
          });
          toReverseY = gsap.quickTo(reverseEl, "y", {
            duration: 0.5,
            ease: "power3",
            modifiers: { y: gsap.utils.unitize(wrap) },
          });
          gsap.set(firstEl, { x: 0 });
          gsap.set(reverseEl, { x: 0 });
        }
      };
      const safeSetup = contextSafe ? contextSafe(setup) : setup;

      const tick = (_time: number, deltaTime: number) => {
        offset -= deltaTime / 15;
        if (isMobile) {
          toFirstX?.(offset);
        } else {
          toFirstY?.(offset);
          toReverseY?.(-offset);
        }
      };

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(safeSetup, 500);
      };

      safeSetup();
      gsap.ticker.add(tick);
      window.addEventListener("resize", onResize);

      return () => {
        window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
        gsap.ticker.remove(tick);
        toFirstX?.tween.kill();
        toFirstY?.tween.kill();
        toReverseY?.tween.kill();
      };
    },
    { scope: root }
  );

  return (
    <div className="marquee-container" ref={root}>
      <div className="marquee-y" aria-hidden="true">
        <ul className="philosophy__ingredients marquee__inner-y" ref={first}>
          {cards.map((card) => (
            <IngredientCard key={card.key} ingredient={card} />
          ))}
        </ul>
      </div>
      <div className="marquee-y" aria-hidden="true">
        <ul className="philosophy__ingredients reverse marquee__inner-y-reverse" ref={reverse}>
          {cards.map((card) => (
            <IngredientCard key={`reverse-${card.key}`} ingredient={card} />
          ))}
        </ul>
      </div>
    </div>
  );
}
