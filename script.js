(function () {
    "use strict";

    const config = window.SITE_CONFIG || {};
    const redirectUrl = (config.redirectUrl || "https://example.com/").trim();

    function redirectVisitor() {
        if (!redirectUrl) return;
        window.location.assign(redirectUrl);
    }

    const notice = document.getElementById("demo-notice");
    const noticeContinue = document.getElementById("demo-notice-continue");
    const prizeNotice = document.getElementById("prize-demo-notice");
    const prizeContinue = document.getElementById("prize-demo-continue");
    function anyNoticeOpen() {
        return !!(
            (notice && !notice.hidden) ||
            (prizeNotice && !prizeNotice.hidden)
        );
    }

    function showNotice(element, button) {
        if (!element) return;
        element.hidden = false;
        document.body.classList.add("demo-notice-open");
        if (button) button.focus();
    }

    function hideNotice(element) {
        if (element) element.hidden = true;
        if (!anyNoticeOpen()) {
            document.body.classList.remove("demo-notice-open");
        }
    }

    // Always start the two-message demo sequence on every page load,
    // including when the visitor refreshes or reopens the page.
    // TEMPORARILY HIDDEN FOR REVIEW — uncomment this line to restore the first notice:
    // showNotice(notice, noticeContinue);

    // Keep the next notice visibly labeled as a demo during review.
    showNotice(prizeNotice, prizeContinue);

    // First notice: acknowledge the demo disclosure, then show the simulated prize message.
    if (noticeContinue) {
        noticeContinue.addEventListener("click", function () {
            hideNotice(notice);
            showNotice(prizeNotice, prizeContinue);
        });
    }

    // Second notice: acknowledge that the prize message is fictional.
    if (prizeContinue) {
        prizeContinue.addEventListener("click", function () {
            // Continue sends the visitor directly to the same destination
            // configured on line 6 of site-config.js.
            redirectVisitor();
        });
    }

    // Every click on the storefront redirects to the one configured destination.
    // The two disclosure buttons are the only exceptions so the notices can be read.
    document.addEventListener("click", function (event) {
        const target = event.target;

        if (
            target && target.closest &&
            target.closest("#demo-notice-continue, #prize-demo-continue")
        ) {
            return;
        }

        if (anyNoticeOpen()) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        redirectVisitor();
    }, true);

    document.addEventListener("submit", function (event) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        if (anyNoticeOpen()) return;
        redirectVisitor();
    }, true);

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;

        const target = event.target;
        if (!target || !target.closest) return;

        if (
            target.closest("#demo-notice-continue, #prize-demo-continue")
        ) return;

        if (anyNoticeOpen()) return;

        const isControl = target.closest(
            "a, button, input, select, textarea, [role='link'], [role='button'], [tabindex]"
        );

        if (isControl) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            redirectVisitor();
        }
    }, true);
})();
