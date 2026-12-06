// Shared navigation: find the toggle and the drawer on each page.
// If either is missing, the links remain available and the script stops safely.
(() => {
    const button = document.querySelector(".menu-toggle");
    const nav = document.getElementById("site-nav");
    if (!button || !nav) return;

    // Only collapse the drawer after the script can open it again.
    document.documentElement.classList.add("js-enabled");

    // Keep the body state and the screen reader's expanded state in sync.
    const setOpen = (open) => {
        document.body.classList.toggle("menu-open", open);
        button.setAttribute("aria-expanded", String(open));
    };

    // Each press flips the current state instead of assuming the drawer is closed.
    button.addEventListener("click", () => {
        setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    // Close the drawer before following any link. Mark the current page for screen readers.
    const currentPage = location.pathname.split("/").pop() || "index.html";
    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            // Return focus if the link opens the same page and the drawer hides.
            if (document.body.classList.contains("menu-open") && link.matches(":focus") && button.getClientRects().length) {
                button.focus();
            }
            setOpen(false);
        });
        if (link.getAttribute("href") === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });

    // Escape dismisses an open drawer and puts keyboard focus back on its button.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
            setOpen(false);
            button.focus();
        }
    });
})();