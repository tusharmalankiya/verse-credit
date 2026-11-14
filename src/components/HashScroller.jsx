"use client";

import { useEffect } from "react";

import {
    scrollToId,
} from "@/utils/smoothScroll";

export default function HashScroller() {

    useEffect(() => {

        // disable browser auto jump
        if ("scrollRestoration" in history) {
            history.scrollRestoration =
                "manual";
        }

        const hash =
            window.location.hash;

        if (!hash) return;

        // prevent instant jump
        // window.scrollTo(0, 0);

        const timeout = setTimeout(() => {

            scrollToId(hash, {
                updateURL: false
            });

        }, 250);

        return () =>
            clearTimeout(timeout);

    }, []);

    return null;
}