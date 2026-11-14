"use client";

import { setLenis } from "@/utils/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

export default function LenisInit() {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        ScrollTrigger.config({
            ignoreMobileResize: true
        })

        const lenis = new Lenis({
            smoothWheel: true,
            syncTouch: false
            // autoRaf: true,
            // anchors: true,
            // duration: 2,
            // lerp: 0.08,
            // smoothWheel: true,
            // smoothTouch: false,
        });

        setLenis(lenis);

        // lenis.start();

        // window.lenis = lenis;

        let rafId;

        function raf(time) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);

        // function raf(time) {
        //     lenis.raf(time);
        //     requestAnimationFrame(raf);
        // }

        // requestAnimationFrame(raf);

        // ✅ Sync Lenis → ScrollTrigger
        lenis.on("scroll", ScrollTrigger.update);

        // gsap.ticker.add((time) => {
        //     lenis.raf(time * 1000);
        // });

        // gsap.ticker.lagSmoothing(0);

        // ScrollTrigger.scrollerProxy(document.body, {
        //     scrollTop(value) {
        //         if (arguments.length) {
        //             lenis.scrollTo(value, { immediate: true });
        //         }
        //         return window.scrollY;
        //     },
        //     getBoundingClientRect() {
        //         return {
        //             top: 0,
        //             left: 0,
        //             width: window.innerWidth,
        //             height: window.innerHeight,
        //         };
        //     },
        // });

        ScrollTrigger.refresh();

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            // window.lenis = null;
        };
    }, [])

    return null;
}