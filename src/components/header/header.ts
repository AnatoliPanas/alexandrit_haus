const treatmentToggle =
    document.querySelector<HTMLButtonElement>("#treatment-toggle");
  const treatmentArrow =
    document.querySelector<HTMLButtonElement>("#treatment-arrow");
  const languageToggle =
    document.querySelector<HTMLButtonElement>("#language-toggle");
  const languageMenu = document.querySelector<HTMLDivElement>("#language-menu");
  const currentLanguage =
    document.querySelector<HTMLSpanElement>("#current-language");

  function toggleTreatments() {
    const isOpen = treatmentToggle?.getAttribute("aria-expanded") === "true";
    const newState = !isOpen;

    treatmentToggle?.setAttribute("aria-expanded", String(newState));
    treatmentArrow?.setAttribute("aria-expanded", String(newState));

    const desktopSubmenu = document.querySelector<HTMLElement>(
      "#desktop-treatment-submenu",
    );

    if (desktopSubmenu) {
      desktopSubmenu.hidden = !newState;
    }
  }

  treatmentToggle?.addEventListener("click", toggleTreatments);
  treatmentArrow?.addEventListener("click", toggleTreatments);

  const processToggle =
    document.querySelector<HTMLButtonElement>("#process-toggle");
  const processArrow =
    document.querySelector<HTMLButtonElement>("#process-arrow");

  function toggleProcess() {
    const isOpen = processToggle?.getAttribute("aria-expanded") === "true";

    processToggle?.setAttribute("aria-expanded", String(!isOpen));
    processArrow?.setAttribute("aria-expanded", String(!isOpen));
  }

  processToggle?.addEventListener("click", toggleProcess);
  processArrow?.addEventListener("click", toggleProcess);

  languageToggle?.addEventListener("click", () => {
    const isOpen = languageToggle.getAttribute("aria-expanded") === "true";

    languageToggle.setAttribute("aria-expanded", String(!isOpen));
    if (languageMenu) {
      languageMenu.hidden = isOpen;
    }
  });

  function selectLanguage(button: HTMLButtonElement) {
    const language = button.dataset.language;

    if (!language) return;

    if (currentLanguage) {
      currentLanguage.textContent = language;
    }

    if (languageMenu) {
      languageMenu.hidden = true;
    }

    languageToggle?.setAttribute("aria-expanded", "false");

    document.documentElement.lang =
      language === "UA" ? "uk" : language.toLowerCase();

    document.dispatchEvent(
      new CustomEvent("language-change", {
        detail: { language },
      }),
    );
  }

  languageMenu
    ?.querySelectorAll<HTMLButtonElement>("button")
    .forEach((button) => {
      button.addEventListener("click", () => selectLanguage(button));
    });

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (
      target instanceof Node &&
      !languageToggle?.contains(target) &&
      !languageMenu?.contains(target)
    ) {
      if (languageMenu) {
        languageMenu.hidden = true;
      }

      languageToggle?.setAttribute("aria-expanded", "false");
    }
  });

  // Mobile Sidebar
  const mobileMenuToggle = document.querySelector<HTMLButtonElement>(
    "#mobile-menu-toggle",
  );

  const mobileSidebar = document.querySelector<HTMLElement>("#mobile-sidebar");

  const sidebarOverlay =
    document.querySelector<HTMLDivElement>("#sidebar-overlay");

  const sidebarClose =
    document.querySelector<HTMLButtonElement>("#sidebar-close");

  const sidebarTreatmentToggle = document.querySelector<HTMLButtonElement>(
    "#sidebar-treatment-toggle",
  );

  const sidebarTreatmentSubmenu = document.querySelector<HTMLElement>(
    "#sidebar-treatment-submenu",
  );

  function toggleSidebarTreatments() {
    const isOpen =
      sidebarTreatmentToggle?.getAttribute("aria-expanded") === "true";

    const newState = !isOpen;

    sidebarTreatmentToggle?.setAttribute("aria-expanded", String(newState));

    if (sidebarTreatmentSubmenu) {
      sidebarTreatmentSubmenu.hidden = !newState;
    }
  }

  sidebarTreatmentToggle?.addEventListener("click", toggleSidebarTreatments);

  function openSidebar() {
    mobileSidebar?.classList.add("is-open");
    sidebarOverlay?.classList.add("is-open");

    mobileSidebar?.setAttribute("aria-hidden", "false");
    mobileMenuToggle?.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";
  }

  function closeSidebar() {
    mobileSidebar?.classList.remove("is-open");
    sidebarOverlay?.classList.remove("is-open");

    mobileSidebar?.setAttribute("aria-hidden", "true");
    mobileMenuToggle?.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";
  }

  mobileMenuToggle?.addEventListener("click", openSidebar);
  sidebarClose?.addEventListener("click", closeSidebar);
  sidebarOverlay?.addEventListener("click", closeSidebar);

  mobileSidebar?.querySelectorAll(".sidebar-navigation a").forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSidebar();
    }
  });