"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/lib/data";
import type { Product } from "@/types";

/* L'ordre du catalogue et des collections est celui de la page d'origine. */
const GRID_SLUGS = [
  "vitamin-c-15-brightening-serum",
  "bha-tea-tree-acne-clearing-toneressence",
  "aha-brightening-exfoliant-cleanserface-wash",
  "pomegranate-and-mint-hydrating-tonic",
  "bio-exfoliant-brightening-sleeping-mask",
  "phyto-retinol-peptide-eye-cream",
  "rosehip-bakuchiol-skin-perfecting-oil",
  "hyaluronic-squalane-water-creme",
  "manjistha-and-saffron-moisture-gel",
  "acne-calming-herb-rescue-mask",
  "aha-brightening-exfoliant-toneressence",
  "kumkumadi-radiance-facial-oil",
] as const;

const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((product) => [product.slug, product]));
const GRID_PRODUCTS = GRID_SLUGS.map((slug) => PRODUCT_BY_SLUG.get(slug)!).filter(
  (product): product is Product => Boolean(product),
);

const RANGES = [
  "Pure Brilliance",
  "Varnaya Blends",
  "Daily Dew",
  "Clear Difference",
  "C Luminance",
];

const TYPES = [
  "Serums",
  "Toners",
  "Cleansers",
  "Tonics",
  "Sleeping Mask",
  "Moisturisers",
  "Facial Oils",
];

const INGREDIENTS = [
  "AHAs",
  "Hyaluronic Acid",
  "Niacinamide",
  "Vitamin C",
  "Azelaic Acid",
  "BHAs",
  "CICA",
  "Pentavitin",
  "Rosehip",
  "Phyto Retinol",
  "Squalane",
];

const COLLECTIONS = [
  {
    line1: "For Glowing & Healthy Skin,",
    line2: "Pure Brilliance",
    arrowColor: "#F0CBCE",
    slugs: [
      "aha-brightening-exfoliant-cleanserface-wash",
      "bio-exfoliant-brightening-sleeping-mask",
      "aha-brightening-exfoliant-toneressence",
    ],
  },
  {
    line1: "A Blend of Ayurveda & Scinece,",
    line2: "Varnaya Blends",
    arrowColor: "#D8D0C4",
    slugs: [
      "rosehip-bakuchiol-skin-perfecting-oil",
      "manjistha-and-saffron-moisture-gel",
      "acne-calming-herb-rescue-mask",
      "kumkumadi-radiance-facial-oil",
    ],
  },
  {
    line1: "For Daily Hydration & Nourishment,",
    line2: "Daily Dew",
    arrowColor: "#D0C8DF",
    slugs: [
      "pomegranate-and-mint-hydrating-tonic",
      "phyto-retinol-peptide-eye-cream",
      "hyaluronic-squalane-water-creme",
    ],
  },
  {
    line1: "For Reduce Blackouts & Breakouts,",
    line2: "Clear Difference",
    arrowColor: "#C2CDDE",
    slugs: ["bha-tea-tree-acne-clearing-toneressence"],
  },
  {
    line1: "For Brightening & Revitalizing,",
    line2: "C Luminance",
    arrowColor: "#F3D7AF",
    slugs: ["vitamin-c-15-brightening-serum"],
  },
] as const;

const DESKTOP_ARROW_PATH =
  "M554.586 348.365C554.788 348.594 555.137 348.616 555.365 348.414L559.089 345.128C559.317 344.926 559.339 344.577 559.137 344.349C558.936 344.12 558.587 344.099 558.358 344.3L555.049 347.221L552.128 343.912C551.926 343.683 551.577 343.661 551.349 343.863C551.12 344.065 551.098 344.413 551.3 344.642L554.586 348.365ZM1.16986 31.8883C154.053 -17.5738 296.512 -4.53168 398.664 53.8484C500.798 112.218 562.686 215.931 554.449 347.966L555.551 348.035C563.814 215.57 501.702 111.464 399.211 52.8902C296.738 -5.67328 153.947 -18.6996 0.830145 30.8383L1.16986 31.8883Z";

const MOBILE_ARROW_PATH =
  "M0.463205 232.372C0.392619 232.669 0.575728 232.966 0.872192 233.037L5.70334 234.187C5.99981 234.258 6.29736 234.075 6.36795 233.778C6.43853 233.482 6.25542 233.184 5.95896 233.113L1.6646 232.091L2.68707 227.797C2.75766 227.5 2.57455 227.203 2.27808 227.132C1.98162 227.061 1.68407 227.245 1.61348 227.541L0.463205 232.372ZM21.319 1.5518C59.1542 1.67652 83.9752 11.6852 98.1765 27.6249C112.372 43.5579 116.06 65.5346 111.373 89.833C101.995 138.456 59.1155 196.089 0.710803 232.03L1.2892 232.97C59.8845 196.911 103.005 139.044 112.457 90.042C117.185 65.5279 113.496 43.1609 99.0005 26.8907C84.5107 10.6273 59.327 0.573482 21.3226 0.448203L21.319 1.5518Z";

const SLIDER_ARROW_PATH =
  "M12.3536 4.35355C12.5488 4.15829 12.5488 3.84171 12.3536 3.64645L9.17157 0.464466C8.97631 0.269204 8.65973 0.269204 8.46447 0.464466C8.2692 0.659728 8.2692 0.976311 8.46447 1.17157L11.2929 4L8.46447 6.82843C8.2692 7.02369 8.2692 7.34027 8.46447 7.53553C8.65973 7.7308 8.97631 7.7308 9.17157 7.53553L12.3536 4.35355ZM0 4.5H12V3.5H0V4.5Z";

function DesktopArrow() {
  return (
    <svg
      className="arrow-text d-none d-md-block"
      width="560"
      height="349"
      viewBox="0 0 560 349"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <mask id="maskarrowtext_collection">
        <path
          className="mask-path-intro"
          strokeDasharray="835, 850"
          strokeDashoffset="0"
          data-duration="1.4"
          d={DESKTOP_ARROW_PATH}
        />
      </mask>
      <path mask="url(#maskarrowtext_collection)" d={DESKTOP_ARROW_PATH} fill="black" />
    </svg>
  );
}

function MobileArrow() {
  return (
    <svg
      className="arrow-text d-block d-md-none"
      width="115"
      height="235"
      viewBox="0 0 115 235"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <mask id="maskarrowtext_collectionM">
        <path
          className="mask-path-intro"
          strokeDasharray="380, 380"
          strokeDashoffset="0"
          data-duration="1.2"
          d={MOBILE_ARROW_PATH}
        />
      </mask>
      <path mask="url(#maskarrowtext_collectionM)" d={MOBILE_ARROW_PATH} fill="black" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg
      className="icon-chevron"
      width="7"
      height="13"
      viewBox="0 0 7 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.00006 11.8677L6.24512 6.62262L1.00006 1.37756"
        stroke="#414141"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarqueeButton({ href, label, repeat }: { href: string; label: string; repeat: number }) {
  return (
    <Link href={href} className="btn fade-bottom-intro magnet">
      <span className="marquee-parent">{label}</span>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__inner">
          {Array.from({ length: repeat }, (_, index) => (
            <span key={index}>{label}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

function SliderArrow({
  direction,
  color,
  onClick,
}: {
  direction: "prev" | "next";
  color: string;
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void;
}) {
  return (
    <div
      className={`slider-arrow ${direction === "prev" ? "left slider-prev" : "slider-next"} icon-clone`}
      style={{ backgroundColor: color }}
      role="button"
      aria-label={direction === "prev" ? "Previous products" : "Next products"}
      onClick={onClick}
    >
      <svg
        className="icon-arrow"
        width="13"
        height="8"
        viewBox="0 0 13 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d={SLIDER_ARROW_PATH} fill="white" />
      </svg>
    </div>
  );
}

function toggleValue(value: string, values: string[], setter: (next: string[]) => void) {
  setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
}

export default function ProductsPage() {
  const [selectedRanges, setSelectedRanges] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [openGroups, setOpenGroups] = useState<string[]>(["Range"]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const hasFilters =
    selectedRanges.length > 0 || selectedTypes.length > 0 || selectedIngredients.length > 0;

  const filteredProducts = useMemo(() => {
    if (!hasFilters) return GRID_PRODUCTS;
    return GRID_PRODUCTS.filter((product) => {
      if (selectedRanges.length > 0 && !selectedRanges.includes(product.collection)) return false;
      if (selectedTypes.length > 0 && !selectedTypes.includes(product.category)) return false;
      return true;
    });
  }, [hasFilters, selectedRanges, selectedTypes]);

  const gridTitle = [...selectedRanges, ...selectedTypes, ...selectedIngredients].join(", ");

  const slide = (direction: 1 | -1) => (event: React.MouseEvent<HTMLDivElement>) => {
    const list = event.currentTarget.closest(".product__list");
    const wrapper = list?.querySelector(".swiper-wrapper") as HTMLElement | null;
    if (!wrapper) return;
    wrapper.scrollBy({
      left: direction * (wrapper.clientWidth + 15),
      behavior: "smooth",
    });
  };

  const renderFilterGroup = (title: string, items: readonly string[], selected: string[], setter: (next: string[]) => void) => {
    const isOpen = openGroups.includes(title);
    return (
      <div className={`accordion-toggle ${isOpen ? "is--active" : ""}`}>
        <button
          type="button"
          className="accordion-toggle__title"
          onClick={() => toggleValue(title, openGroups, setOpenGroups)}
        >
          <p>{title}</p>
          <Chevron />
        </button>
        <div className="accordion-toggle__content">
          <ul>
            {items.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={selected.includes(item) ? "is--selected" : undefined}
                  aria-pressed={selected.includes(item)}
                  onClick={() => toggleValue(item, selected, setter)}
                >
                  <span>{item}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="products">
      <section id="collection">
        <div className="collection__intro">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h1>Meet Our</h1>
                <h1 className="collection__title2 font-serif d-block d-md-none">
                  complete
                  <br />
                  <span>lineup</span>
                </h1>
                <DesktopArrow />
                <MobileArrow />
              </div>
            </div>
          </div>

          <div className="row-bottom d-none d-md-flex">
            <div className="col-md-8">
              <div className="cta">
                <h2>
                  Understand
                  <br />Your <span className="font-serif">Routine</span>
                </h2>
                <p>
                  Skincare is not just about the products you use, but it’s also about how you use
                  those products effectively. Head over to clean journal to read more.
                </p>
                <MarqueeButton href="/journal" label="Read More" repeat={8} />
              </div>
            </div>
            <div className="col-md-4">
              <h1 className="collection__title2 font-serif text-center">
                complete
                <br />
                lineup
              </h1>
            </div>
          </div>

          <div className="collection__intro-img parallax">
            <div className="media-img n-a desktop parallax-image">
              <img src="/shop-hero.jpg" alt="Shop Banner" />
            </div>
            <div className="media-img n-a mobile parallax-image">
              <img src="/shop-hero-m.jpg" alt="Shop Banner" />
            </div>
          </div>
        </div>
      </section>

      <section id="product">
        <div className="container">
          <div className="cta d-block d-md-none">
            <h2>
              Find Your
              <br />
              <span className="font-serif">Routine</span>
            </h2>
            <p className="text-gray3">
              Answer a few simple question about your skin and we will build you a perfect
              personalised regimen for your skin goals.
            </p>
            <MarqueeButton href="/" label="Get Your Regimen" repeat={4} />
          </div>

          <div
            className="filter-toggle d-block d-md-none"
            role="button"
            tabIndex={0}
            aria-expanded={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((open) => !open)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setMobileFiltersOpen((open) => !open);
              }
            }}
          >
            <span>
              Filters <Chevron />
            </span>
          </div>
          <span />

          <div className="row">
            <div className="col-md-2 product-sticky">
              <div
                className={`product__filters product-sticky-content accordion d-none d-md-block ${
                  mobileFiltersOpen ? "is--open" : ""
                }`}
              >
                <div className="filters-clear accordion__title">
                  <span>Filters</span>
                  <Chevron />
                </div>
                <div className="product__filters-wrapper accordion__content">
                  <div className="product__filters-collection">
                    {renderFilterGroup("Range", RANGES, selectedRanges, setSelectedRanges)}
                    {renderFilterGroup("Type", TYPES, selectedTypes, setSelectedTypes)}
                    {renderFilterGroup(
                      "Ingredients",
                      INGREDIENTS,
                      selectedIngredients,
                      setSelectedIngredients,
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-1 d-none d-md-block" />

            <div id="productgrid" className={`col-md-9 ${hasFilters ? "is--active" : ""}`}>
              <h2 className="grid__title">{gridTitle}</h2>
              <div className="grid__list">
                {filteredProducts.map((product, index) => (
                  <div key={product.id} className="card-wrapper" data-index={index}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>

            <div id="productlist" className={`col-md-9 ${hasFilters ? "is--hidden" : ""}`}>
              {COLLECTIONS.map((collection) => {
                const products = collection.slugs
                  .map((slug) => PRODUCT_BY_SLUG.get(slug)!)
                  .filter((product): product is Product => Boolean(product));
                return (
                  <div className="product__list slider" key={collection.line2}>
                    <div className="product__list-head">
                      <h2 className="product__title">
                        <span className="text-gray">{collection.line1}</span>
                        <br />
                        <span
                          className="font-serif text-underline-border-2"
                          style={{ ["--border-color" as string]: collection.arrowColor }}
                        >
                          {collection.line2}
                        </span>
                      </h2>
                      <div className="slider-arrow-wrapper">
                        <SliderArrow direction="prev" color={collection.arrowColor} onClick={slide(-1)} />
                        <SliderArrow direction="next" color={collection.arrowColor} onClick={slide(1)} />
                      </div>
                    </div>
                    <div className="product__list-item swiper">
                      <div className="swiper-wrapper">
                        {products.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
