const INGREDIENTS = [
  {
    name: "Glycolic Acid",
    image:
      "https://images.prismic.io/truekind/Z9R60jiBA97Gigh6_glycolic-acid.jpg?auto=format,compress",
  },
  {
    name: "Centella Asiatica",
    image:
      "https://images.prismic.io/truekind/Z9R60ziBA97Gigh7_centella-asiatica.jpg?auto=format,compress",
  },
  {
    name: "Azelaic Acid",
    image:
      "https://images.prismic.io/truekind/Z9R61DiBA97Gigh8_azelaic-acid.jpg?auto=format,compress",
  },
  {
    name: "Pentavitin",
    image:
      "https://images.prismic.io/truekind/Z9R61TiBA97Gigh9_pentavitin.jpg?auto=format,compress",
  },
  {
    name: "Turmeric",
    image:
      "https://images.prismic.io/truekind/Z9R61jiBA97Gigh-_turmeric.jpg?auto=format,compress",
  },
  {
    name: "Witch Hazel",
    image:
      "https://images.prismic.io/truekind/Z9R61ziBA97Gigh__witch-hazel.jpg?auto=format,compress",
  },
  {
    name: "Fruit AHA Complex",
    image:
      "https://images.prismic.io/truekind/Z9SEiziBA97Gigj-_fruit-aha-complex.jpg?auto=format,compress",
  },
  {
    name: "Hyaluronic Acid",
    image:
      "https://images.prismic.io/truekind/Z9SEjDiBA97Gigj__hyaluronic-acid.jpg?auto=format,compress",
  },
] as const;

const MARQUEE_CARDS = Array.from({ length: 16 }, (_, index) => ({
  ...INGREDIENTS[index % INGREDIENTS.length],
  key: `${INGREDIENTS[index % INGREDIENTS.length].name}-${index}`,
}));

function IconDown() {
  return (
    <svg className="icon-down" width="8" height="36" viewBox="0 0 8 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3.66787 35.6599C3.8513 35.8433 4.1487 35.8433 4.33212 35.6599L7.32126 32.6708C7.50469 32.4873 7.50469 32.1899 7.32126 32.0065C7.13783 31.8231 6.84043 31.8231 6.65701 32.0065L4 34.6635L1.34299 32.0065C1.15956 31.8231 0.862167 31.8231 0.678739 32.0065C0.495311 32.1899 0.495311 32.4873 0.678739 32.6708L3.66787 35.6599ZM3.5303 0.769531L3.5303 35.3278L4.4697 35.3278L4.4697 0.769531L3.5303 0.769531Z" fill="white" />
    </svg>
  );
}

function StarIcon({ fill }: { fill: string }) {
  return (
    <svg className="icon-1" width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16.5 0C16.5 0 17.9497 8.10256 21.4236 11.5764C24.8974 15.0503 33 16.5 33 16.5C33 16.5 24.8974 17.9497 21.4236 21.4236C17.9497 24.8974 16.5 33 16.5 33C16.5 33 15.0503 24.8974 11.5764 21.4236C8.10256 17.9497 0 16.5 0 16.5C0 16.5 8.10256 15.0503 11.5764 11.5764C15.0503 8.10256 16.5 0 16.5 0Z" fill={fill} />
    </svg>
  );
}

function DiagonalIcon() {
  return (
    <svg className="icon-2" width="283" height="283" viewBox="0 0 283 283" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="0.646447" y1="282.646" x2="282.646" y2="0.646449" stroke="#D8D8D8" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg className="icon-leaf" width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5.53177 15.0134C15.67 15.0134 16.4867 6.3882 16.552 2.28932C16.5526 2.17783 16.5308 2.06734 16.488 1.96441C16.4451 1.86147 16.382 1.76818 16.3025 1.69005C16.2229 1.61193 16.1285 1.55055 16.0248 1.50956C15.9211 1.46857 15.8103 1.44879 15.6988 1.4514C1.29126 1.71601 1.29126 8.70097 1.29126 15.0134V18.4058" stroke="white" strokeWidth="1.6962" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1.29126 15.0148C1.29126 15.0148 1.29126 9.92623 8.07607 9.07812" stroke="white" strokeWidth="1.6962" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LeafAction() {
  return (
    <svg className="icon-leaf-action" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M17.2607 3.83815C17.1954 7.93703 12.1381 16.5622 2 16.5622C2 10.2498 2.00007 3.26484 16.4075 3.00023C16.519 2.99762 16.6299 3.01739 16.7336 3.05839C16.8373 3.09938 16.9317 3.16076 17.0112 3.23888C17.0908 3.31701 17.1538 3.4103 17.1967 3.51324C17.2396 3.61617 17.2613 3.72665 17.2607 3.83815Z" fill="#30B439" />
    </svg>
  );
}

function TransparentIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M26 26L20 20M8 15C8 15.9193 8.18106 16.8295 8.53284 17.6788C8.88463 18.5281 9.40024 19.2997 10.0503 19.9497C10.7003 20.5998 11.4719 21.1154 12.3212 21.4672C13.1705 21.8189 14.0807 22 15 22C15.9193 22 16.8295 21.8189 17.6788 21.4672C18.5281 21.1154 19.2997 20.5998 19.9497 19.9497C20.5998 19.2997 21.1154 18.5281 21.4672 17.6788C21.8189 16.8295 22 15.9193 22 15C22 14.0807 21.8189 13.1705 21.4672 12.3212C21.1154 11.4719 20.5998 10.7003 19.9497 10.0503C19.2997 9.40024 18.5281 8.88463 17.6788 8.53284C16.8295 8.18106 15.9193 8 15 8C14.0807 8 13.1705 8.18106 12.3212 8.53284C11.4719 8.88463 10.7003 9.40024 10.0503 10.0503C9.40024 10.7003 8.88463 11.4719 8.53284 12.3212C8.18106 13.1705 8 14.0807 8 15Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlanetIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M7.88657 12.7495C8.51027 15.1739 9.82587 17.6709 11.3648 19.2098C13.4691 21.3141 15.5118 22.1413 17.2465 22.2084C18.9746 22.2744 20.5091 21.588 21.6333 20.4616C22.1393 19.9534 22.4649 19.2186 22.6013 18.3056C22.7388 17.3959 22.6838 16.3476 22.4715 15.2619C21.6619 11.1094 17.7965 7.80717 13.0247 6.64557C10.9083 6.13077 9.29347 6.21547 8.41127 7.09987C7.91847 7.59487 7.61487 8.37147 7.52797 9.37687C7.44327 10.3757 7.57527 11.5406 7.88657 12.7495ZM6.35097 9.32847C6.44557 8.21527 6.79097 7.18677 7.52137 6.45307C8.92057 5.05057 11.2284 5.14847 13.3734 5.67097C18.5104 6.92167 22.7432 10.489 23.6364 15.0716C23.8619 16.2266 23.929 17.3761 23.7728 18.4101C23.6188 19.4397 23.236 20.3934 22.5221 21.1095C21.8249 21.8142 20.9884 22.3658 20.066 22.7291C19.1436 23.0924 18.1556 23.2593 17.1651 23.2193C15.0146 23.1379 12.6991 22.1182 10.4606 19.8797C8.76877 18.1879 7.38607 15.5281 6.73267 12.9904C6.40487 11.7177 6.25417 10.4505 6.35097 9.32847Z" fill="black" />
      <path fillRule="evenodd" clipRule="evenodd" d="M17.2156 11.6032C17.5379 11.6505 17.7546 11.9112 17.6985 12.1862L17.1364 14.978L19.7874 18.0118L21.4561 20.2382L23.6638 23.5492C23.8255 23.7923 23.7265 24.1014 23.4427 24.2389C23.1589 24.3775 22.7981 24.2928 22.6364 24.0497L20.4441 20.7607L18.9459 18.7642L14.5437 18.1834C14.2214 18.1405 14.0003 17.882 14.0498 17.607C14.0993 17.332 14.4018 17.1417 14.7241 17.1846L17.9614 17.6125L16.0617 15.4367L11.7497 11.7407C11.6957 11.698 11.6521 11.6436 11.6222 11.5817C11.5923 11.5197 11.5768 11.4518 11.5769 11.3829C11.577 11.3141 11.5927 11.2462 11.6228 11.1844C11.6529 11.1225 11.6967 11.0683 11.7508 11.0257C11.8694 10.9305 12.017 10.8788 12.1691 10.8792C12.3213 10.8796 12.4686 10.9321 12.5868 11.0279L16.1211 14.0573L16.5325 12.0157C16.5875 11.7407 16.8933 11.5559 17.2156 11.6032Z" fill="black" />
    </svg>
  );
}

function FlaskIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g clipPath="url(#philosophy-flask-clip)">
        <path d="M19.1429 5.78564V15.2142L24.7843 22.3956C25.0591 22.7434 25.2303 23.1616 25.2782 23.6022C25.3261 24.0428 25.2489 24.488 25.0553 24.8867C24.8617 25.2854 24.5596 25.6215 24.1836 25.8563C23.8077 26.0911 23.3732 26.2151 22.93 26.2142H9.07002C8.6268 26.2151 8.19231 26.0911 7.8164 25.8563C7.44048 25.6215 7.13839 25.2854 6.94478 24.8867C6.75118 24.488 6.6739 24.0428 6.72183 23.6022C6.76976 23.1616 6.94094 22.7434 7.21574 22.3956L12.8572 15.2142V5.78564M10.5 5.78564H21.5" stroke="black" strokeWidth="1.57143" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <defs>
        <clipPath id="philosophy-flask-clip">
          <rect width="22" height="22" fill="white" transform="translate(5 5)" />
        </clipPath>
      </defs>
    </svg>
  );
}

function BulbIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8.9284 17.4167C8.20932 16.2392 7.8302 14.8856 7.83302 13.5058C7.83302 9.31404 11.2658 5.91675 15.4997 5.91675C19.7336 5.91675 23.1664 9.31404 23.1664 13.5058C23.1692 14.8856 22.7901 16.2392 22.071 17.4167" stroke="black" strokeWidth="1.12195" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.4164 13.5833C16.8289 14.1995 16.1811 14.5416 15.4997 14.5416M15.4997 14.5416C14.8183 14.5416 14.1705 14.1995 13.583 13.5833M15.4997 14.5416V18.8541M18.3747 22.2083L18.2501 22.8283C18.116 23.5058 18.0479 23.8441 17.8955 24.1125C17.6607 24.526 17.2806 24.8375 16.8289 24.9865C16.5366 25.0833 16.1897 25.0833 15.4997 25.0833C14.8097 25.0833 14.4628 25.0833 14.1705 24.9874C13.7187 24.8383 13.3385 24.5264 13.1039 24.1125C12.9515 23.8441 12.8835 23.5058 12.7493 22.8283L12.6247 22.2083M11.0751 20.3855C10.9869 20.121 10.9428 19.9878 10.9476 19.8805C10.953 19.7695 10.9905 19.6624 11.0555 19.5723C11.1204 19.4822 11.2101 19.4128 11.3137 19.3725C11.4134 19.3333 11.5533 19.3333 11.8312 19.3333H19.1682C19.4471 19.3333 19.586 19.3333 19.6857 19.3716C19.7894 19.4119 19.8792 19.4814 19.9442 19.5717C20.0092 19.6621 20.0465 19.7693 20.0518 19.8805C20.0566 19.9878 20.0125 20.12 19.9243 20.3855C19.7614 20.8752 19.68 21.1205 19.5544 21.3189C19.2918 21.7335 18.8802 22.0316 18.4044 22.1517C18.1763 22.2083 17.9195 22.2083 17.4049 22.2083H13.5945C13.0799 22.2083 12.8221 22.2083 12.595 22.1508C12.1193 22.0309 11.7078 21.7331 11.445 21.3189C11.3195 21.1205 11.238 20.8752 11.0751 20.3855Z" stroke="black" strokeWidth="1.12195" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CleanBeautyIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M19 13.5133C15.9125 16.7471 12.8238 24.6846 12.8238 24.6846C12.8238 24.6846 8.41125 13.5133 4 10.9346" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25.8701 6.65584L26.4026 12.1858C26.7476 15.7733 24.0588 18.9671 20.4713 19.3133C16.9513 19.6508 13.7626 17.0783 13.4238 13.5583C13.3428 12.7213 13.4275 11.8764 13.6732 11.0721C13.9189 10.2678 14.3207 9.51975 14.8556 8.87081C15.3906 8.22187 16.0482 7.68472 16.7908 7.29008C17.5335 6.89543 18.3466 6.65103 19.1838 6.57084L25.0788 6.00334C25.1736 5.99421 25.2693 6.00384 25.3604 6.03169C25.4515 6.05954 25.5362 6.10506 25.6096 6.16566C25.6831 6.22625 25.7439 6.30073 25.7886 6.38484C25.8333 6.46895 25.861 6.56104 25.8701 6.65584Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IngredientCard({ ingredient }: { ingredient: (typeof INGREDIENTS)[number] }) {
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

function IngredientMarquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="marquee-y">
      <ul className={`philosophy__ingredients ${reverse ? "reverse marquee__inner-y-reverse" : "marquee__inner-y"}`}>
        {MARQUEE_CARDS.map((card) => (
          <IngredientCard key={reverse ? `reverse-${card.key}` : card.key} ingredient={card} />
        ))}
      </ul>
    </div>
  );
}

function TransparencySection({ right = false }: { right?: boolean }) {
  return (
    <section className={`p-ingradients${right ? " right" : ""}`}>
      <div className="container">
        <h2 className="font-weight-normal text-none">
          {right ? "Thoughtful Packaging, " : "Clean Ingredients, "}
          <br />
          <span className="font-serif-italic">{right ? "Sustainably" : "Radical"}</span>
          {right ? " Made. " : " Transparency. "}
        </h2>
        <div className="icon-circle-wrapper d-flex d-md-none">
          <div className="icon-circle d-flex d-md-none">
            <LeafIcon />
          </div>
        </div>
        <div className="blank-space" />
        <div className="p-ingradients-bottom">
          <div className="icon-circle-wrapper d-none d-md-flex">
            <div className="icon-circle">
              <LeafIcon />
            </div>
            <div className="leaf-action">
              <LeafAction />
            </div>
          </div>
          <div className="p-ingradients-desc">
            <p className="maxwidth">
              We formulate to the highest standards of efficacy and safety – using
              only proven, verified ingredients in bio-compatible bases; and free
              from over 1800 questionable ingredients.
            </p>
            <p className="maxwidth">
              With no black boxes, and nothing to hide, we strive for radical
              formulation transparency, so you will never have to guess what and
              how much of it is in the products you use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PhilosophyPage() {
  return (
    <div className="philosophy">
      <section id="philosophy">
        <div className="philosophy__intro-bg" style={{ backgroundImage: "url('/blogbg.svg')" }} />
        <div className="container">
          <div className="philosophy__intro">
            <div className="philosophy__intro-top">
              <h1 className="parallax-scroll">
                <span className="font-serif">Be</span> True
              </h1>
            </div>
            <div className="media-img n-a mobile">
              <picture>
                <img src="/philosophy-m.png" alt="Philosophy" decoding="async" draggable={false} />
              </picture>
            </div>
            <div className="media-img n-a desktop">
              <picture>
                <img src="/philosophy.png" alt="Philosophy" decoding="async" draggable={false} />
              </picture>
            </div>
            <div className="arrowlong arrowlong-down d-none d-md-flex icon-clone scale-intro" data-scrollto=".philosophy-scroll">
              <IconDown />
            </div>
            <div className="philosophy__intro-bottom">
              <p>
                Our simple philosophy in all that we
                <br />
                do. We are passionate about skin
                <br />
                care, we are truekind.
              </p>
              <h1 className="parallax-scroll">
                <span className="font-serif">Be</span> Kind
              </h1>
            </div>
          </div>
        </div>

        <div className="half__grid half__grid-2 philosophy philosophy-scroll" style={{ background: "#f5f5f5" }}>
          <div className="half__grid-content">
            <div className="half__grid-text">
              <StarIcon fill="#3B3B3B" />
              <h2 className="half__grid-title">
                Honest products that truly work <span className="font-serif">no exceptions!</span>
              </h2>
            </div>
            <div className="half__grid-bottom">
              <div className="media-img n-a">
                <picture>
                  <img src="/175A3672-3-841.jpg" alt="Honest products" decoding="async" draggable={false} />
                </picture>
              </div>
              <p className="half__grid-desc text-gray3">
                Drawing from our rich ayurvedic legacy of over 30 years and embracing
                dermal science, we aim to create transparent skincare that is
                incredibly effective, safe and without harming the environment or the
                planet.
              </p>
            </div>
          </div>
          <div className="half__grid-img parallax">
            <div className="media-img n-a parallax-image">
              <picture>
                <img src="/philosophy-exceptionsface.jpg" alt="Honest products" decoding="async" draggable={false} />
              </picture>
            </div>
          </div>
        </div>
      </section>

      <TransparencySection />

      <section className="m-0 parallax" data-parallax-nomobile="">
        <div className="media-img n-a w-full parallax-image">
          <picture>
            <img src="/philosophy-radical-trasparancy.jpg" alt="Radical trasparancy" decoding="async" draggable={false} />
          </picture>
        </div>
      </section>

      <TransparencySection right />

      <section id="p-proven">
        <div className="half__grid philosophy" style={{ background: "#232323", color: "#ffffff" }}>
          <div className="half__grid-img">
            <div className="marquee-container">
              <IngredientMarquee />
              <IngredientMarquee reverse />
            </div>
          </div>
          <div className="half__grid-content">
            <div className="half__grid-text">
              <StarIcon fill="white" />
              <h3 className="half__grid-title">
                Only proven Ingredients, <span className="font-serif">quality over quantity</span> always!
              </h3>
              <DiagonalIcon />
            </div>
            <div className="half__grid-bottom">
              <h3 className="half__grid-desc half__grid-desc-2 maxwidth-2">
                1800+
                <br />
                <span className="half__grid-desc2 text-none font-weight-normal">
                  unsafe ingredients <span className="font-serif">excluded</span>
                </span>
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section id="p-benefit">
        <div className="container">
          <div className="row">
            <div className="col-md-2 col-6 mb-5 mb-md-0">
              <div className="p-benefit-icon">
                <div className="media-img n-a image">
                  <img src="/icon-vegan-cruelty-free.png" alt="Vegan & Cruelty Free" decoding="async" draggable={false} />
                </div>
              </div>
              <p className="p-benefit-text">Vegan &amp; Cruelty Free</p>
            </div>
            <div className="col-md-2 col-6 mb-5 mb-md-0">
              <div className="p-benefit-icon"><TransparentIcon /></div>
              <p className="p-benefit-text">100% Transparent &amp; Proven Formula</p>
            </div>
            <div className="col-md-2 col-6 mb-5 mb-md-0">
              <div className="p-benefit-icon"><PlanetIcon /></div>
              <p className="p-benefit-text">Kind to planet Packeging</p>
            </div>
            <div className="col-md-2 col-6 mb-5 mb-md-0">
              <div className="p-benefit-icon"><FlaskIcon /></div>
              <p className="p-benefit-text">Multitasking Formulas</p>
            </div>
            <div className="col-md-2 col-6 mb-5 mb-md-0">
              <div className="p-benefit-icon"><BulbIcon /></div>
              <p className="p-benefit-text">Sustainable Manufacturing</p>
            </div>
            <div className="col-md-2 col-6 mb-5 mb-md-0">
              <div className="p-benefit-icon"><CleanBeautyIcon /></div>
              <p className="p-benefit-text">Clean &amp; Pure Beauty</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
