"use client";

import SubTitle from "@/components/ui/SubTitle/SubTitle";
import "./experiences.css";

import Star from "@/assets/icons/review-star.svg";
import Image from "next/image";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Pagination } from "swiper/modules";

export default function Experiences() {
  const swiperRef = useRef(null);
  const swiperInstance = useRef(null);
  const paginationRef = useRef(null);

  const rem = (value) =>
    value * parseFloat(getComputedStyle(document.documentElement).fontSize);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 990px)");

    const handleMediaChange = (event) => {
      if (event.matches) {
        if (!swiperInstance.current && swiperRef.current) {
          swiperInstance.current = new Swiper(swiperRef.current, {
            modules: [Pagination],

            wrapperClass: "review-cards-wrapper",
            slideClass: "review-card",

            slidesPerView: 1.2,
            spaceBetween: rem(1),
            breakpoints: {
              0: {
                slidesPerView: 1,
              },
              479: {
                slidesPerView: 1,
              },
              630: {
                slidesPerView: 1.3,
              },
            },

            // grid: {
            //   rows: 2,
            //   fill: "row",
            // },

            pagination: {
              el: paginationRef.current,
              clickable: true,
            },
          });
        }
      } else {
        if (swiperInstance.current) {
          swiperInstance.current.destroy(true, true);
          swiperInstance.current = null;
        }
      }
    };

    // Initial check
    handleMediaChange(mediaQuery);

    // Listen for breakpoint changes
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);

      if (swiperInstance.current) {
        swiperInstance.current.destroy(true, true);
        swiperInstance.current = null;
      }
    };
  }, []);

  return (
    <section id="experiences" className="section-experiences">
      <div className="container">
        <div className="experiences-sec-wrap">
          <div className="section-head-wrap">
            <SubTitle text={`MEMBER EXPERIENCES`} />
            <h2 className="section-heading" data-text-animation="reveal">
              A better way to shop, loved by members.
            </h2>
          </div>
          <div className="reviews-stats" data-text-animation="fade">
            <div className="reviews-stars">
              <div className="reviews-stars-wrapper">
                <Star className="star" />
                <Star className="star" />
                <Star className="star" />
                <Star className="star" />
                <Star className="star" />
              </div>
              <span>4.8</span>
            </div>
            <div className="reviews-dot"></div>
            <p className="reviews-txt"> 77 MEMBER REVIEWS</p>
          </div>

          <div
            ref={swiperRef}
            className="review-cards"
            data-text-animation="fade"
          >
            <div className="review-cards-wrapper">
              <div className="review-card">
                <div className="review-card-inner">
                  <div className="rc-top">
                    <Image
                      width={500}
                      height={200}
                      src="/assets/rc-img-1.png"
                      alt="rc-img-1"
                    />
                    <p>
                      &quot;The exclusive discounts make shopping at my
                      favourite brands even better. VÉRSE has genuinely changed
                      how I shop.&quot;
                    </p>
                  </div>
                  <div className="rc-bottom">
                    <span className="rc-name">Sarah C.</span>
                    <span className="rc-sub">MEMBER REVIEW</span>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="review-card-inner">
                  <div className="rc-top">
                    <Image
                      width={500}
                      height={200}
                      src="/assets/rc-img-2.png"
                      alt="rc-img-2"
                    />
                    <p>
                      &quot;The priority checkout is a fantastic benefit. I love
                      having access to privileges that make everyday experiences
                      feel special.&quot;
                    </p>
                  </div>
                  <div className="rc-bottom">
                    <span className="rc-name">Michael R.</span>
                    <span className="rc-sub">MEMBER REVIEW</span>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="review-card-inner">
                  <div className="rc-top">
                    <Image
                      width={500}
                      height={200}
                      src="/assets/rc-img-3.png"
                      alt="rc-img-3"
                    />
                    <p>
                      &quot;One card, so many benefits. The partner offers are
                      excellent, and discovering new stores through VÉRSE is a
                      great experience.&quot;
                    </p>
                  </div>
                  <div className="rc-bottom">
                    <span className="rc-name">Emily T.</span>
                    <span className="rc-sub">MEMBER REVIEW</span>
                  </div>
                </div>
              </div>
            </div>
            <div
              ref={paginationRef}
              className="common-pagination line review-cards-pagination"
              data-text-animation="fade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
