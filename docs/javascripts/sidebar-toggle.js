(function () {
  const STORAGE_KEY = "mkdocs-sidebar-collapsed";
  let hidePeekTimer = null;

  function applyCollapsedState(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    if (!collapsed) {
      document.body.classList.remove("sidebar-peek");
    }
    const input = document.getElementById("nav-collapse-switch-input");
    if (input) {
      input.checked = !collapsed;
    }
  }

  function openPeek() {
    if (!document.body.classList.contains("sidebar-collapsed")) return;
    if (hidePeekTimer) {
      clearTimeout(hidePeekTimer);
      hidePeekTimer = null;
    }
    document.body.classList.add("sidebar-peek");
  }

  function scheduleClosePeek() {
    if (!document.body.classList.contains("sidebar-collapsed")) return;
    if (hidePeekTimer) clearTimeout(hidePeekTimer);
    hidePeekTimer = setTimeout(function () {
      document.body.classList.remove("sidebar-peek");
      hidePeekTimer = null;
    }, 180);
  }

  function highlightQuestions() {
    const content = document.querySelector(".md-content__inner");
    if (!content) return;

    content.querySelectorAll("p").forEach(function (p) {
      const txt = (p.textContent || "").trim();
      if (/^Question\s*:/i.test(txt)) {
        p.classList.add("interview-question");
      }
    });

    content.querySelectorAll("h2, h3").forEach(function (h) {
      if (/interview question/i.test(h.textContent || "")) {
        let next = h.nextElementSibling;
        while (next && next.tagName !== "BLOCKQUOTE" && !/^H[1-6]$/.test(next.tagName)) {
          next = next.nextElementSibling;
        }
        if (next && next.tagName === "BLOCKQUOTE") {
          next.classList.add("interview-question");
        }
      }
    });
  }

  function bindSidebarHover() {
    const sidebar = document.querySelector(".md-sidebar--primary");
    if (sidebar && !sidebar.dataset.peekBound) {
      sidebar.dataset.peekBound = "true";
      sidebar.addEventListener("mouseenter", openPeek);
      sidebar.addEventListener("mouseleave", scheduleClosePeek);
    }
  }

  function initSidebarToggle() {
    if (!document.getElementById("nav-collapse-switch")) {
      const label = document.createElement("label");
      label.id = "nav-collapse-switch";
      label.className = "nav-switch-floating";
      label.title = "Hover to peek · Click to pin/unpin sidebar";
      label.setAttribute("aria-label", "Toggle left navigation sidebar");

      const input = document.createElement("input");
      input.id = "nav-collapse-switch-input";
      input.type = "checkbox";
      input.checked = true;

      const slider = document.createElement("span");
      slider.className = "nav-switch-slider";

      input.addEventListener("change", function () {
        const collapsed = !input.checked;
        localStorage.setItem(STORAGE_KEY, String(collapsed));
        applyCollapsedState(collapsed);
      });

      label.addEventListener("mouseenter", openPeek);
      label.addEventListener("mouseleave", scheduleClosePeek);

      label.appendChild(input);
      label.appendChild(slider);
      document.body.appendChild(label);
    }

    bindSidebarHover();
    const saved = localStorage.getItem(STORAGE_KEY) === "true";
    applyCollapsedState(saved);
    highlightQuestions();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initSidebarToggle);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSidebarToggle);
  } else {
    initSidebarToggle();
  }
})();
