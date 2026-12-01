"use client";

import { useRef } from "react";
import Link from "next/link";
import { FooterLogo } from "@/components/home/HomeIcons";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { gsap, useGSAP } from "@/lib/gsap";

const EXPLORE = [
  { href: "/products", label: "Shop" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/gallery", label: "Gallery" },
  { href: "/journal", label: "Journal" },
  { href: "/login", label: "Sign Up/Login" },
];

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.to(".footer__parallax .wrapper", {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root }
  );

  return (
    <footer ref={root} id="footer">
      <div className="footer__parallax">
        <div className="wrapper">
          <div className="media-img n-a desktop connect__end footer__parallax-image">
            <picture>
              <img src="/footer.jpg" alt="Footer" decoding="async" draggable={false} />
            </picture>
          </div>
          <div className="media-img n-a mobile connect__end footer__parallax-image">
            <picture>
              <img src="/footer-m.jpg" alt="Footer" decoding="async" draggable={false} />
            </picture>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row footer__wrapper">
          <div className="col-md-5 order-2 order-md-1">
            <div className="row gx-0">
              <div className="col-md-4 col-6">
                <p className="subtitle text-gray2">Explore</p>
                <ul>
                  {EXPLORE.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-md-4 col-6">
                <p className="subtitle text-gray2">Follow Us</p>
                <ul>
                  <li>
                    <a href="https://www.instagram.com/truekind.skin/" target="_blank" rel="noopener noreferrer" className="link">Instagram</a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/truekind.skin/" target="_blank" rel="noopener noreferrer" className="link">Facebook</a>
                  </li>
                </ul>
              </div>
              <div className="col-md-4 col-12 mt-5 mt-md-0">
                <p className="subtitle text-gray2">Contact Us</p>
                <ul>
                  <li><span>tk@brandsofbia.com</span></li>
                  <li><span>1111-2222-3333</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-2 d-none d-md-block order-md-2" />

          <div className="col-md-5 footer__email-wrapper order-1 order-md-2">
            <div className="footer__email">
              <h5 className="footer__email-title text-uppercase"> Hear more <br /> from Us </h5>
              <p className="maxwidth-0 text-gray2">Get the latest news about skincare tips and new products.</p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="footer__copyright">
          <FooterLogo />
          <p className="font-small">Clean, Conscious, Clinical Skincare! Honest products that truly work</p>
          <div className="footer__copyright-wrapper">
            <p className="footer__copyright-right mb-3 mb-md-0">© 2026 TrueKind, All Rights Reserved</p>
            <ul className="footer__copyright-links">
              <li><p className="disclaimer">Disclaimer</p></li>
              <li><p className="credits">Credits</p></li>
              <li>
                <p className="name">
                  {" "}Website By: <a href="https://abhishekjha.me/" target="_blank" rel="noopener noreferrer">Abhishek </a> &amp;{" "}
                  <a href="https://reksaandhika.com/" target="_blank" rel="noopener noreferrer">Reksa</a>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
