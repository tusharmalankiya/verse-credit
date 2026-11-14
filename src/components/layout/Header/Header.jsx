"use client";

import { Arrow, HamMenuIcon, HamCloseIcon } from "@/components/icons";
import "./Header.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { scrollToId } from "@/utils/smoothScroll";
import { getLenis } from "@/utils/lenis";

// import gsap from "gsap";

import Logo from "@/assets/Logo.svg";

const navItems = [
  {
    id: "#benefits",
    label: "Benefits",
  },
  {
    id: "#experiences",
    label: "Experiences",
  },
  {
    id: "#partners",
    label: "Partners",
  },
  {
    id: "#faqs",
    label: "FAQs",
  },
];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [activeSection, setActiveSection] = useState("");
  const lastScrollY = useRef(0);

  // const logoRef = useRef(null);

  // Nav Menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lenis = getLenis();

  useEffect(() => {
    const handleNavbarVisibility = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 10);

      // ignore small movements
      if (Math.abs(currentScrollY - lastScrollY.current) < 5) return;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        // scroll down → hide
        setHidden(true);
      } else {
        // scroll up → show
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleNavbarVisibility, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleNavbarVisibility);
  }, []);

  // active section detection
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
            // console.log(entry.target.id);
          }
        });
      },
      {
        root: null,

        // top bottom
        rootMargin: "-45% 0px -45% 0px", //middle 10% area

        threshold: 0,
      },
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  function handleScroll(e, id) {
    e.preventDefault();

    scrollToId(id);
  }

  // Nav Mobile
  useEffect(() => {}, []);

  function openMenu() {
    lenis?.stop();
    setIsMenuOpen(true);
  }

  function closeMenu() {
    lenis?.start();
    setIsMenuOpen(false);
  }

  function handleNavMenu() {
    if (isMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  //   useEffect(() => {
  //     const ctx = gsap.context(() => {
  //       const paths = gsap.utils.toArray("path", logoRef.current);

  //       paths.forEach((path) => {
  //         const length = path.getTotalLength();

  //         gsap.set(path, {
  //           fill: "transparent",
  //           stroke: "#0B1F46",
  //           strokeWidth: 0.8,
  //           strokeDasharray: length,
  //           strokeDashoffset: length,
  //         });
  //       });

  //      const tl = gsap.timeline({
  //   repeat: -1,
  //   repeatDelay: 0.5,
  // });

  // tl.to(paths, {
  //   strokeDashoffset: 0,
  //   duration: 1.5,
  //   stagger: 0.15,
  //   ease: "power2.inOut",
  // });

  // tl.to(paths, {
  //   fill: "#0B1F46",
  //   duration: 0.5,
  //   stagger: 0.08,
  //   ease: "power1.out",
  // }, "-=0.3");

  // // Hold the completed logo
  // tl.to({}, { duration: 1 });

  // // Reset and erase the logo
  // tl.to(paths, {
  //   fill: "transparent",
  //   strokeDashoffset: (i, path) => path.getTotalLength(),
  //   duration: 1,
  //   stagger: 0.08,
  //   ease: "power2.inOut",
  // });
  //     }, logoRef);

  //     return () => ctx.revert();
  //   }, []);

  return (
    <>
      <div
        onClick={handleNavMenu}
        className={`nav-overlay ${isMenuOpen ? "active" : ""}`}
      ></div>
      <header
        className={`nav ${hidden ? "hidden" : ""} ${
          isScrolled ? "scrolled" : ""
        }`}
      >
        <div className="container">
          <div className="nav-wrapper">
            <div className="nav-left">
              <Link
                href="/"
                className="nav-logo"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = "/";
                }}
              >
                <Logo />
              </Link>
            </div>
            <div className="nav-middle">
              <ul className={`nav-links-wrapper ${isMenuOpen ? "active" : ""}`}>
                {navItems.map((navItem) => (
                  <li
                    onClick={closeMenu}
                    key={navItem.id}
                    className={`nav-link ${activeSection === navItem.id ? "active" : ""}`}
                  >
                    <a
                      href={navItem.id}
                      onClick={(e) => handleScroll(e, navItem.id)}
                    >
                      {navItem.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nav-right">
              <div className={`ham-menu-icon ${isMenuOpen ? "active" : ""}`}>
                <div onClick={handleNavMenu} className="nav-ham-icon-wrapper">
                  {/* <div class={`hamburger ${isMenuOpen ? "is-active" : ""}`} id="hamburger">
          <span class="line"></span>
          <span class="line"></span>
          <span class="line"></span>
        </div> */}
                  <div className="nav-ham-icon">
                    <HamMenuIcon />
                  </div>
                  <div className="nav-ham-close-icon">
                    <HamCloseIcon />
                  </div>
                </div>
              </div>
              <a href="mailto:hello@verse.com">
                <button className="cta-btn">
                  Apply Now
                  <Arrow />
                </button>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
