"use client";

import { Arrow } from "@/components/icons";
import "./hero.css";
import Image from "next/image";
import { scrollToId } from "@/utils/smoothScroll";

const HeroShape = () => {
  return (
    <svg
      className="hero-shape"
      width="100%"
      height="100%"
      viewBox="0 0 619 736"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M531 736L619 0H381.5L0 736H531Z"
        fill="url(#paint0_linear_355_76)"
        fillOpacity="0.2"
      />
      <defs>
        <linearGradient
          id="paint0_linear_355_76"
          x1="309.5"
          y1="0"
          x2="309.5"
          y2="736"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.08" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity="0.64" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default function Hero() {
   function handleScroll(e, id, offset = 0) {
      e.preventDefault();
  
      scrollToId(id, {
        offset: offset,
      });
    }

  return (
    <section data-eager id="about" className="section-hero">
      <div className="container">
        <div className="hero-wrapper">
          <HeroShape />
          <div className="hero-left">
            <h1 data-text-animation="reveal" className="hero-heading">Shopping Privileges</h1>
            <p data-text-animation="fade" className="hero-para">
              A premium credit card that brings you exclusive discounts,
              priority checkout and exceptional shopping experiences at selected
              partner stores.
            </p>

            <div className="hero-cta-wrapper">
              <a data-text-animation="fade" href="mailto:hello@verse.com">
                <button className="cta-btn white">
                  Apply Now
                  <Arrow />
                </button>
              </a>
              <a href="#benefits" onClick={(e) => handleScroll(e, "#benefits")} data-text-animation="fade">
              <button className="cta-btn">Explore Benefits</button>

              </a>
            </div>
          </div>
          <div data-text-animation="fade" className="hero-right">
            <Image
              width={699}
              height={459}
              src={"/assets/hero-img.png"}
              alt="hero-image"
              className="hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
