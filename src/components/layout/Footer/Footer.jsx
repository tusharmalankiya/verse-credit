"use client";

import "./Footer.css";

import Logo from "@/assets/Logo.svg";
import DropDown from "@/assets/dropdown.svg";

import GitHub from "@/assets/connect/github.svg";
import LinkedIn from "@/assets/connect/linkedin.svg";
import X from "@/assets/connect/x.svg";

import { scrollToId } from "@/utils/smoothScroll";
import { useState } from "react";

export default function Footer() {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const isMobile = () =>
    typeof window !== "undefined" && window.innerWidth < 991;

  const toggleAccordion = (index) => {
    if (!isMobile()) return;

    setActiveAccordion((prev) => (prev === index ? null : index));
  };

  function handleScroll(e, id, offset = 0) {
    e.preventDefault();

    scrollToId(id, {
      offset: offset,
    });
  }
  const remToPx = (rem) =>
    rem * parseFloat(getComputedStyle(document.documentElement).fontSize);

  return (
    <section className="section-footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-top-wrapper">
            <div className="footer-content-block">
              <Logo className="footer-logo" />
              <p className="footer-txt">
                Premium shopping privileges. More value in every experience.
              </p>
            </div>
            <div
              className={`footer-content-block ${activeAccordion === 0 ? "active" : ""}`}
            >
              <div
                className="footer-cat-block"
                onClick={() => toggleAccordion(0)}
              >
                <span className="footer-cat-title">BENEFITS</span>
                <DropDown
                  className={`dropdown-icon ${activeAccordion === 0 ? "active" : ""}`}
                />
              </div>

              <div className="footer-links-wrapper">
                <div className="footer-links-inner">
                  <ul className="footer-links">
                    <li className="footer-link">
                      <a
                        href="#benefits"
                        onClick={(e) => handleScroll(e, "#benefits")}
                      >
                        Exclusive Discounts
                      </a>
                    </li>
                    <li className="footer-link">
                      <a
                        href="#benefits"
                        onClick={(e) => handleScroll(e, "#benefits")}
                      >
                        Priority Checkout
                      </a>
                    </li>
                    <li className="footer-link">
                      <a
                        href="#benefits"
                        onClick={(e) => handleScroll(e, "#benefits")}
                      >
                        Member Rewards
                      </a>
                    </li>
                    <li className="footer-link">
                      <a
                        href="#benefits"
                        onClick={(e) => handleScroll(e, "#benefits")}
                      >
                        Partner Offers
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              className={`footer-content-block ${activeAccordion === 1 ? "active" : ""}`}
            >
              <div
                onClick={() => toggleAccordion(1)}
                className="footer-cat-block"
              >
                <span className="footer-cat-title">COMPANY</span>
                <DropDown
                  className={`dropdown-icon ${activeAccordion === 1 ? "active" : ""}`}
                />
              </div>

              <div className="footer-links-wrapper">
                <div className="footer-links-inner">
                  <ul className="footer-links">
                    <li className="footer-link">
                      <a
                        href="#about"
                        onClick={(e) => handleScroll(e, "#about")}
                      >
                        About VÉRSE
                      </a>
                    </li>
                    <li className="footer-link">
                      <a
                        href="#partners"
                        onClick={(e) =>
                          handleScroll(e, "#partners", remToPx(6.25))
                        }
                      >
                        Our Partners
                      </a>
                    </li>
                    <li className="footer-link">
                      <a href="#faqs" onClick={(e) => handleScroll(e, "#faqs")}>
                        FAQs
                      </a>
                    </li>
                    <li className="footer-link">
                      <a href="mailto:hello@verse.com">Contact</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              className={`footer-content-block connect ${activeAccordion === 2 ? "active" : ""}`}
            >
              <div
                onClick={() => toggleAccordion(2)}
                className="footer-cat-block"
              >
                <span className="footer-cat-title">CONNECT</span>
                <DropDown
                  className={`dropdown-icon ${activeAccordion === 2 ? "active" : ""}`}
                />
              </div>

              <div className="footer-links-wrapper">
                <div className="footer-links-inner">
                  <div className="footer-connect">
                    <ul className="footer-links">
                      <li className="footer-link">
                        <a href="mailto:hello@verse.com">hello@verse.com</a>
                      </li>
                      <li className="footer-link">
                        <a href="tel:+9191909099">+91 91919 09099</a>
                      </li>
                    </ul>
                    <div className="footer-connect-icons">
                      <a
                        href="http://github.com/tushar-the-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHub className="f-connect-icon" />
                      </a>
                      <a
                        href="http://github.com/tushar-the-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <LinkedIn className="f-connect-icon" />
                      </a>
                      <a
                        href="http://github.com/tushar-the-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <X className="f-connect-icon" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-wrapper">
            <p>©2026 VÉRSE. All rights reserved</p>
            <div className="f-bottom-right">
              <a href="mailto:hello@verse.com" className="fb-link">
                <p>Terms & Conditions</p>
              </a>
              <div className="fb-right-div"></div>
              <a href="mailto:hello@verse.com" className="fb-link">
                <p>Privacy Policy</p>
              </a>
            </div>
            <p className="f-bottom-credit">
              Designed & Developed By{" "}
              <a href="" target="_blank" rel="noopener noreferrer">
                Tushar Malankiya
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="fb-credit-block">
        <div className="container">

      <p className="f-bottom-credit m">
        Designed & Developed By{" "}
        <a href="" target="_blank" rel="noopener noreferrer">
          Tushar Malankiya
        </a>
      </p>
        </div>
      </div>
    </section>
  );
}
