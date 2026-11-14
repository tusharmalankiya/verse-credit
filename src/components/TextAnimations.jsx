"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function TextAnimations() {
    useGSAP(() => {
        const prefersReduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReduced) {
            gsap.set("[data-text-animation]", {
                visibility: "visible"
            })
            return
        }

        const splits = [];


        function text_animation(batch) {
            const tl = gsap.timeline();

            batch.forEach((item, index) => {
                const type = item.dataset.textAnimation;

                gsap.set(item, {
                    visibility: "visible"
                })

                if (type === "fade") {
                    tl.fromTo(item, {
                        opacity: 0,
                        y: '40'
                    },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1.2,
                            ease: "power2.out"
                        },
                        index === 0 ? "0": "-=0.7"
                    );
                }

                if (type === "reveal") {
                    const split = new SplitText(item, {
                        type: 'lines, words, chars',
                        autoSplit: true,
                        linesClass: 'text-animation-line'
                    });
                    splits.push(split);

                    tl.from(split.chars, {
                        yPercent: 100,
                        duration: 0.5,
                        ease: "power1.out",
                        stagger: { amount: 0.5 }
                    },
                index === 0 ? "0": "-=1"
                );
                }
            })
        }


        const sections = gsap.utils.toArray("section, .partners-banner");
        // const header = gsap.utils.toArray("header");
        // text_animation(header);
        sections.forEach((section) => {
            const txtBlocks = gsap.utils.toArray(
                section.querySelectorAll("[data-text-animation]")
            );

            if (section.hasAttribute("data-eager")) {
                text_animation(txtBlocks);
            } else {
                ScrollTrigger.batch(txtBlocks, {
                    start: "top 80%",
                    once: true,
                    onEnter: (batch) => {
                        text_animation(batch)
                    }
                })
            }

        })

        ScrollTrigger.refresh();

        // const observer = new ResizeObserver(() => {
        //     ScrollTrigger.refresh();
        // });

        // observer.observe(document.body);

        return () => {
            splits.forEach(split => split.revert());
            // observer.disconnect();
        }
    })
    return null;
}