let animationFrame = null;

function getDuration(distance) {
    // return Math.min(
    //     2200,
    return Math.max(
        600,
        472.143 *
        Math.log(Math.abs(distance) + 125) -
        1750
    )
    // );
}


function easeInOutCubic(t) {
    return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
}


export function smoothScrollTo(target, options = {}) {
    if (!target) return;

    const navHeight =
    document.querySelector("header")
        ?.getBoundingClientRect().height ?? 0;

    const {
        offset = 0,
        updateURL = false,
        hash = "",
    } = options;

    const start = window.pageYOffset;

    const targetPosition =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        ( offset + navHeight );

    const distance = targetPosition - start;

    // =========================
    // ACCESSIBILITY
    // =========================

     const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (prefersReducedMotion) {
        window.scrollTo(0, targetPosition);

        if (updateURL && hash) {
            history.pushState(null, "", hash);
        }

        return;
    }

    const duration = getDuration(distance);

    let startTime = null;

    // =========================
    // CANCEL PREVIOUS ANIMATION
    // =========================
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }

    function animation(currentTime) {
        if (startTime === null) {
            startTime = currentTime;
        }

        const timeElapsed =
            currentTime - startTime;

        const progress = Math.min(
            timeElapsed / duration,
            1
        );

        const easedProgress =
            easeInOutCubic(progress);

        const run =
            start + distance * easedProgress;

        window.scrollTo(0, run);

        if (timeElapsed < duration) {
             animationFrame = requestAnimationFrame(animation);
        }
    }

    // =========================
    // UPDATE URL HASH
    // =========================
    if (updateURL && hash) {
        history.pushState(null, "", hash);
    }

    animationFrame = requestAnimationFrame(animation);

}

export function scrollToId(id, options = {}) {
    const target = document.querySelector(id);

    if (!target) return;

    smoothScrollTo(target, {
        ...options,
        hash: id,
    });
}
