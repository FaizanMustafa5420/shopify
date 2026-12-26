document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const items = document.querySelectorAll(".faq-item");

  // Navbar scroll effect
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // FAQ initial closed state (no refresh flash)
  items.forEach((item) => {
    item.classList.remove("is-open", "is-ready");
    const btn = item.querySelector(".faq-btn");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      items.forEach((item) => item.classList.add("is-ready"));
    });
  });

  // FAQ accordion toggle
  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Footer Region & Language Modal
  const localeTrigger = document.querySelector(".locale-trigger");
  const localeLabel = document.querySelector(".locale-label");
  const regionModal = document.getElementById("region-modal");
  const regionDialog = regionModal?.querySelector(".region-modal");
  const regionClose = regionModal?.querySelector(".region-modal-close");
  const regionForm = regionModal?.querySelector(".region-modal-form");
  const regionSelect = document.getElementById("region-select");
  const languageSelect = document.getElementById("language-select");

  const openRegionModal = () => {
    if (!regionModal || !localeTrigger) return;
    regionModal.hidden = false;
    requestAnimationFrame(() => {
      regionDialog?.classList.add("is-open");
    });
    localeTrigger.setAttribute("aria-expanded", "true");
    regionSelect?.focus();
  };

  const closeRegionModal = (restoreFocus = true) => {
    if (!regionModal || !localeTrigger) return;
    regionDialog?.classList.remove("is-open");
    regionModal.hidden = true;
    localeTrigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) localeTrigger.focus();
  };

  localeTrigger?.addEventListener("click", () => {
    const isOpen = localeTrigger.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeRegionModal();
    } else {
      openRegionModal();
    }
  });

  regionClose?.addEventListener("click", () => closeRegionModal());

  regionModal?.addEventListener("click", (e) => {
    if (e.target === regionModal) {
      closeRegionModal(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && regionModal && !regionModal.hidden) {
      closeRegionModal();
    }
  });

  regionForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (localeLabel && regionSelect && languageSelect) {
      localeLabel.textContent = `${regionSelect.value} | ${languageSelect.value}`;
    }
    closeRegionModal();
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.querySelector(".navbar .start");

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      window.location.href = "signup.html";
    });
  }
});
