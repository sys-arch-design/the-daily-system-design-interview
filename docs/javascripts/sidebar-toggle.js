(function () {
  const STORAGE_KEY = "mkdocs-sidebar-collapsed";

  function applyCollapsedState(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    const hideBtn = document.getElementById("sidebar-collapse-btn");
    const showBtn = document.getElementById("sidebar-expand-btn");
    if (hideBtn) {
      hideBtn.setAttribute("aria-expanded", String(!collapsed));
    }
    if (showBtn) {
      showBtn.style.display = collapsed ? "inline-flex" : "none";
    }
  }

  function highlightQuestions() {
    const content = document.querySelector(".md-content__inner");
    if (!content) return;

    // Tag paragraphs starting with "Question:"
    content.querySelectorAll("p").forEach(function (p) {
      const txt = (p.textContent || "").trim();
      if (/^Question\s*:/i.test(txt)) {
        p.classList.add("interview-question");
      }
    });

    // Tag blockquotes right after an Interview Question heading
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

  function initSidebarToggle() {
    const sidebar = document.querySelector(".md-sidebar--primary .md-sidebar__scrollwrap");
    if (sidebar && !document.getElementById("sidebar-collapse-btn")) {
      const wrap = document.createElement("div");
      wrap.className = "sidebar-toggle-wrap";

      const hideBtn = document.createElement("button");
      hideBtn.id = "sidebar-collapse-btn";
      hideBtn.type = "button";
      hideBtn.className = "sidebar-toggle-btn";
      hideBtn.title = "Collapse navigation sidebar";
      hideBtn.innerHTML = '<span class="toggle-arrow">&laquo;</span> <span>Hide Navigation</span>';
      hideBtn.addEventListener("click", function () {
        localStorage.setItem(STORAGE_KEY, "true");
        applyCollapsedState(true);
      });

      wrap.appendChild(hideBtn);
      sidebar.insertBefore(wrap, sidebar.firstChild);
    }

    if (!document.getElementById("sidebar-expand-btn")) {
      const showBtn = document.createElement("button");
      showBtn.id = "sidebar-expand-btn";
      showBtn.type = "button";
      showBtn.className = "sidebar-expand-btn";
      showBtn.title = "Show navigation sidebar";
      showBtn.innerHTML = '<span class="toggle-arrow">&raquo;</span> <span>Menu</span>';
      showBtn.addEventListener("click", function () {
        localStorage.setItem(STORAGE_KEY, "false");
        applyCollapsedState(false);
      });
      document.body.appendChild(showBtn);
    }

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
