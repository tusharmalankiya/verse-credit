"use client";

import SubTitle from "@/components/ui/SubTitle/SubTitle";
import "./benefits.css";
import ShoppingBag from "@/assets/icons/shopping-bag.svg";
import Arrow from "@/assets/icons/top-right-arrow.svg";
import Lightning from "@/assets/icons/lightning.svg";
import Shop from "@/assets/icons/shop.svg";
import Gift from "@/assets/icons/gift.svg";
import Card from "@/assets/icons/card.svg";
import Star from "@/assets/icons/star-outline.svg";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Pagination } from "swiper/modules";

export default function Benefits() {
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

            wrapperClass: "benefits-content-wrap",
            slideClass: "benefits-block",

            slidesPerView: 1.2,
            spaceBetween: rem(1),
            breakpoints: {
              0: {
                slidesPerView: 1,
              },
              550: {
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
    <section id="benefits" className="section-benefits">
      <div className="container">
        <div className="benefits-sec-wrapper">
          <div className="section-head-wrap">
            <SubTitle text={`our benefits`} />
            <h2 className="section-heading" data-text-animation="reveal">
              More privileges. Better experiences.
            </h2>
          </div>
          <div
            ref={swiperRef}
            className="benefits-content"
            data-text-animation="fade"
          >
            <div className="benefits-content-wrap">
              <div className="benefits-block">
                <div className="benefits-block-inner">
                  <ShoppingBag />
                  <div className="benefits-block-right">
                    <div className="ben-r-top">
                      <h6 className="benefits-title">Exclusive Discounts</h6>
                      <p className="benefits-txt">
                        Enjoy special prices and exclusive offers at selected
                        stories
                      </p>
                    </div>
                    <a href="mailto:hello@verse.com">
                      <button className="learn-more-btn">
                        Learn more
                        <Arrow />
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="benefits-block">
                <div className="benefits-block-inner">
                  <Lightning />
                  <div className="benefits-block-right">
                    <div className="ben-r-top">
                      <h6 className="benefits-title">Priority Checkout</h6>
                      <p className="benefits-txt">
                        Skip the regular queue with dedicated checkout
                        privileges.
                      </p>
                    </div>
                    <a href="mailto:hello@verse.com">
                      <button className="learn-more-btn">
                        Learn more
                        <Arrow />
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="benefits-block">
                <div className="benefits-block-inner">
                  <Shop />
                  <div className="benefits-block-right">
                    <div className="ben-r-top">
                      <h6 className="benefits-title">Premium Partners</h6>
                      <p className="benefits-txt">
                        Access exclusive benefits across our curated merchant
                        network.
                      </p>
                    </div>
                    <a href="mailto:hello@verse.com">
                      <button className="learn-more-btn">
                        Learn more
                        <Arrow />
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="benefits-block">
                <div className="benefits-block-inner">
                  <Gift />
                  <div className="benefits-block-right">
                    <div className="ben-r-top">
                      <h6 className="benefits-title">Member Rewards</h6>
                      <p className="benefits-txt">
                        Discover special promotions and shopping privileges.
                      </p>
                    </div>
                    <a href="mailto:hello@verse.com">
                      <button className="learn-more-btn">
                        Learn more
                        <Arrow />
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="benefits-block">
                <div className="benefits-block-inner">
                  <Card />
                  <div className="benefits-block-right">
                    <div className="ben-r-top">
                      <h6 className="benefits-title">Seamless Payments</h6>
                      <p className="benefits-txt">
                        Enjoy convenient payments wherever your card is
                        accepted.
                      </p>
                    </div>
                    <a href="mailto:hello@verse.com">
                      <button className="learn-more-btn">
                        Learn more
                        <Arrow />
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="benefits-block">
                <div className="benefits-block-inner">
                  <Star />
                  <div className="benefits-block-right">
                    <div className="ben-r-top">
                      <h6 className="benefits-title">Everyday Exclusives</h6>
                      <p className="benefits-txt">
                        Experience more value with privileges designed around
                        you.
                      </p>
                    </div>
                    <a href="mailto:hello@verse.com">
                      <button className="learn-more-btn">
                        Learn more
                        <Arrow />
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              ref={paginationRef}
              className="common-pagination benefits-swiper-pagination"
              data-text-animation="fade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
