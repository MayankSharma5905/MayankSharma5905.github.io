// Draw the career line once on page load.
window.addEventListener("DOMContentLoaded", () => {
  const line = document.querySelector(".line");
  if (line) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => line.classList.add("is-drawn"));
    });
  }

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");

  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => setMenu(menu.hidden));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }

  // ---------- Copy email ----------
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  let copyTimer;

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email;
      let ok = false;
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch {
        try { ok = fallbackCopy(email); } catch { ok = false; }
      }

      clearTimeout(copyTimer);
      if (ok) {
        copyLabel.textContent = "Copied!";
        copyBtn.classList.add("is-copied");
        copyTimer = setTimeout(() => {
          copyLabel.textContent = "Copy email";
          copyBtn.classList.remove("is-copied");
        }, 2200);
      } else {
        copyLabel.textContent = email;
      }
    });
  }

  // ---------- Résumé modal ----------
  const modal = document.getElementById("resume-modal");
  const closeBtn = modal.querySelector("[data-resume-close]");
  let lastTrigger = null;

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    if (menu && !menu.hidden) setMenu(false);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll("[data-resume-open]").forEach((btn) =>
    btn.addEventListener("click", () => openModal(btn))
  );
  closeBtn.addEventListener("click", closeModal);
  document.getElementById("print-resume").addEventListener("click", () => window.print());

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    // Keep Tab focus inside the dialog
    if (e.key === "Tab") {
      const focusables = modal.querySelectorAll("button, a[href]");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
});
