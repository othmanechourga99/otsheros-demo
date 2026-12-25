/**
 * PraRoz Landing Page - script.js
 * Handles:
 * - Mobile navigation toggle
 * - Header scroll state
 * - Active nav link on scroll/click
 * - Search form interaction
 * - Login/Signup form toggle
 * - Show/hide password
 * - Form validation (login, signup, contact)
 * - Small toast notifications
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------
   * 1. ELEMENTS
   * ------------------------------ */
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const showSignupBtn = document.getElementById("showSignup");
  const showLoginBtn = document.getElementById("showLogin");

  const contactForm = document.getElementById("contactForm");

  /* ------------------------------
   * 2. MOBILE MENU TOGGLE
   * ------------------------------ */
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close menu when a nav link is clicked (useful on mobile)
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      const clickedInside = navMenu.contains(e.target) || navToggle.contains(e.target);
      if (!clickedInside && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ------------------------------
   * 3. HEADER SCROLL EFFECT
   * ------------------------------ */
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ------------------------------
   * 4. ACTIVE NAV LINK ON SCROLL
   * ------------------------------ */
  const sections = Array.from(document.querySelectorAll("section[id]"));

  function updateActiveLink() {
    const scrollPos = window.scrollY + 140; // offset for fixed header

    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const matches = href === `#${currentId}`;
      link.classList.toggle("active", matches);
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  /* ------------------------------
   * 5. SEARCH FORM
   * ------------------------------ */
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();

      if (!query) {
        showToast("Please type something to search.", "error");
        searchInput.focus();
        return;
      }

      // Demo behavior: show feedback (no backend in this static project)
      showToast(`Searching for: "${query}"`, "success");

      // Optionally clear after search
      // searchInput.value = "";
    });
  }

  /* ------------------------------
   * 6. LOGIN / SIGNUP TOGGLE
   * ------------------------------ */
  function showSignupForm() {
    if (!loginForm || !signupForm) return;
    loginForm.classList.add("auth-form--hidden");
    signupForm.classList.remove("auth-form--hidden");
    clearFormMessages(loginForm);
    clearFormMessages(signupForm);
  }

  function showLoginForm() {
    if (!loginForm || !signupForm) return;
    signupForm.classList.add("auth-form--hidden");
    loginForm.classList.remove("auth-form--hidden");
    clearFormMessages(loginForm);
    clearFormMessages(signupForm);
  }

  if (showSignupBtn) {
    showSignupBtn.addEventListener("click", showSignupForm);
  }
  if (showLoginBtn) {
    showLoginBtn.addEventListener("click", showLoginForm);
  }

  /* ------------------------------
   * 7. SHOW / HIDE PASSWORD
   * ------------------------------ */
  function setupPasswordToggle(buttonId, inputId) {
    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);
    if (!button || !input) return;

    button.addEventListener("click", () => {
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      button.classList.toggle("showing", isHidden);
      button.setAttribute("aria-pressed", String(isHidden));
      button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
  }

  setupPasswordToggle("toggleLoginPassword", "loginPassword");
  setupPasswordToggle("toggleSignupPassword", "signupPassword");

  /* ------------------------------
   * 8. VALIDATION HELPERS
   * ------------------------------ */
  function isValidEmail(email) {
    // Simple, practical email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(input, errorEl, message) {
    if (input) input.classList.add("error");
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    if (input) input.classList.remove("error");
    if (errorEl) errorEl.textContent = "";
  }

  function setFormMessage(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = "form-message " + (type || "");
  }

  function clearFormMessages(form) {
    if (!form) return;
    form.querySelectorAll(".field-error").forEach((el) => { el.textContent = ""; });
    form.querySelectorAll(".input").forEach((el) => { el.classList.remove("error"); });
    const msg = form.querySelector(".form-message");
    if (msg) {
      msg.textContent = "";
      msg.className = "form-message";
    }
  }

  // Clear error on input as the user types
  function attachLiveClear(input, errorEl) {
    if (!input) return;
    input.addEventListener("input", () => clearError(input, errorEl));
  }

  /* ------------------------------
   * 9. LOGIN FORM VALIDATION
   * ------------------------------ */
  const loginEmail = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const loginEmailError = document.getElementById("loginEmailError");
  const loginPasswordError = document.getElementById("loginPasswordError");
  const loginMessage = document.getElementById("loginMessage");

  attachLiveClear(loginEmail, loginEmailError);
  attachLiveClear(loginPassword, loginPasswordError);

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const emailVal = loginEmail.value.trim();
      const passwordVal = loginPassword.value.trim();

      // Email
      if (!emailVal) {
        setError(loginEmail, loginEmailError, "Email is required.");
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        setError(loginEmail, loginEmailError, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearError(loginEmail, loginEmailError);
      }

      // Password
      if (!passwordVal) {
        setError(loginPassword, loginPasswordError, "Password is required.");
        isValid = false;
      } else if (passwordVal.length < 6) {
        setError(loginPassword, loginPasswordError, "Password must be at least 6 characters.");
        isValid = false;
      } else {
        clearError(loginPassword, loginPasswordError);
      }

      if (!isValid) {
        setFormMessage(loginMessage, "Please fix the errors above.", "error");
        return;
      }

      // Demo success (no real backend)
      setFormMessage(loginMessage, "Login successful! (Demo)", "success");
      showToast("Welcome back! Login successful (demo).", "success");
      loginForm.reset();
    });
  }

  /* ------------------------------
   * 10. SIGNUP FORM VALIDATION
   * ------------------------------ */
  const signupName = document.getElementById("signupName");
  const signupEmail = document.getElementById("signupEmail");
  const signupPassword = document.getElementById("signupPassword");
  const signupNameError = document.getElementById("signupNameError");
  const signupEmailError = document.getElementById("signupEmailError");
  const signupPasswordError = document.getElementById("signupPasswordError");
  const signupMessage = document.getElementById("signupMessage");

  attachLiveClear(signupName, signupNameError);
  attachLiveClear(signupEmail, signupEmailError);
  attachLiveClear(signupPassword, signupPasswordError);

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const nameVal = signupName.value.trim();
      const emailVal = signupEmail.value.trim();
      const passwordVal = signupPassword.value.trim();

      // Name
      if (!nameVal) {
        setError(signupName, signupNameError, "Name is required.");
        isValid = false;
      } else if (nameVal.length < 2) {
        setError(signupName, signupNameError, "Please enter your full name.");
        isValid = false;
      } else {
        clearError(signupName, signupNameError);
      }

      // Email
      if (!emailVal) {
        setError(signupEmail, signupEmailError, "Email is required.");
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        setError(signupEmail, signupEmailError, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearError(signupEmail, signupEmailError);
      }

      // Password
      if (!passwordVal) {
        setError(signupPassword, signupPasswordError, "Password is required.");
        isValid = false;
      } else if (passwordVal.length < 6) {
        setError(signupPassword, signupPasswordError, "Password must be at least 6 characters.");
        isValid = false;
      } else {
        clearError(signupPassword, signupPasswordError);
      }

      if (!isValid) {
        setFormMessage(signupMessage, "Please fix the errors above.", "error");
        return;
      }

      // Demo success
      setFormMessage(signupMessage, "Account created successfully! (Demo)", "success");
      showToast("Account created! You can now log in (demo).", "success");
      signupForm.reset();

      // Switch back to login after a short moment
      setTimeout(() => {
        showLoginForm();
        setFormMessage(loginMessage, "Account created. Please log in.", "success");
      }, 1200);
    });
  }

  /* ------------------------------
   * 11. CONTACT FORM VALIDATION
   * ------------------------------ */
  const contactName = document.getElementById("contactName");
  const contactEmail = document.getElementById("contactEmail");
  const contactMessageInput = document.getElementById("contactMessage");
  const contactNameError = document.getElementById("contactNameError");
  const contactEmailError = document.getElementById("contactEmailError");
  const contactMessageError = document.getElementById("contactMessageError");
  const contactFormMessage = document.getElementById("contactFormMessage");

  attachLiveClear(contactName, contactNameError);
  attachLiveClear(contactEmail, contactEmailError);
  attachLiveClear(contactMessageInput, contactMessageError);

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const nameVal = contactName.value.trim();
      const emailVal = contactEmail.value.trim();
      const msgVal = contactMessageInput.value.trim();

      if (!nameVal) {
        setError(contactName, contactNameError, "Name is required.");
        isValid = false;
      } else {
        clearError(contactName, contactNameError);
      }

      if (!emailVal) {
        setError(contactEmail, contactEmailError, "Email is required.");
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        setError(contactEmail, contactEmailError, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearError(contactEmail, contactEmailError);
      }

      if (!msgVal) {
        setError(contactMessageInput, contactMessageError, "Message is required.");
        isValid = false;
      } else if (msgVal.length < 10) {
        setError(contactMessageInput, contactMessageError, "Please write a bit more (at least 10 characters).");
        isValid = false;
      } else {
        clearError(contactMessageInput, contactMessageError);
      }

      if (!isValid) {
        setFormMessage(contactFormMessage, "Please fix the errors above.", "error");
        return;
      }

      setFormMessage(contactFormMessage, "Message sent successfully! (Demo)", "success");
      showToast("Your message has been sent (demo).", "success");
      contactForm.reset();
    });
  }

  /* ------------------------------
   * 12. TOAST NOTIFICATION (small helper)
   * ------------------------------ */
  function showToast(message, type) {
    // Remove existing toast
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = `toast toast--${type || "success"}`;
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.textContent = message;

    // Inline styles so it works without extra CSS editing
    Object.assign(toast.style, {
      position: "fixed",
      right: "20px",
      bottom: "24px",
      maxWidth: "min(360px, calc(100vw - 40px))",
      padding: "14px 18px",
      borderRadius: "8px",
      background: type === "error" ? "rgba(160, 40, 40, 0.96)" : "rgba(20, 110, 70, 0.96)",
      color: "#fff",
      fontSize: "0.92rem",
      lineHeight: "1.5",
      boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
      zIndex: "9999",
      opacity: "0",
      transform: "translateY(10px)",
      transition: "opacity 0.25s ease, transform 0.25s ease",
      pointerEvents: "none"
    });

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    });

    // Remove after 2.8s
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  /* ------------------------------
   * 13. SETTINGS PANEL (TEMPLATE FEATURE)
   * ------------------------------ */
  const settingsToggle = document.getElementById("settingsToggle");
  const settingsPanel = document.getElementById("settingsPanel");
  const settingsClose = document.getElementById("settingsClose");
  const colorOptions = Array.from(document.querySelectorAll(".color-swatch"));
  const modeSwitch = document.getElementById("modeSwitch");
  const bgAnimSwitch = document.getElementById("bgAnimSwitch");
  const bgOptions = Array.from(document.querySelectorAll(".bg-option"));
  const resetSettings = document.getElementById("resetSettings");
  const bgImage = document.querySelector(".bg-image");

  const SETTINGS_KEY = "otsheros_template_settings";

  const defaultSettings = {
    accentColor: "#ff7200",
    lightMode: false,
    bgAnimation: true,
    background: "background-pro.jpg"
  };

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
      return { ...defaultSettings, ...(saved || {}) };
    } catch (e) {
      return { ...defaultSettings };
    }
  }

  function saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  function applyAccentColor(color) {
    document.documentElement.style.setProperty("--orange", color);
    // Derive a slightly darker hover color
    document.documentElement.style.setProperty("--orange-dark", adjustColor(color, -18));
    document.documentElement.style.setProperty("--orange-glow", hexToRgba(color, 0.35));
    colorOptions.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.color.toLowerCase() === color.toLowerCase());
    });
  }

  function applyMode(isLight) {
    document.body.classList.toggle("light-mode", isLight);
    if (modeSwitch) {
      modeSwitch.classList.toggle("on", isLight);
      modeSwitch.setAttribute("aria-checked", String(isLight));
    }
  }

  function applyBgAnimation(enabled) {
    document.body.classList.toggle("no-bg-animation", !enabled);
    if (bgAnimSwitch) {
      bgAnimSwitch.classList.toggle("on", enabled);
      bgAnimSwitch.setAttribute("aria-checked", String(enabled));
    }
  }

  function applyBackground(bg) {
    if (bgImage && bg) {
      bgImage.setAttribute("src", bg);
    }
    bgOptions.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bg === bg);
    });
  }

  function applySettings(settings) {
    applyAccentColor(settings.accentColor);
    applyMode(settings.lightMode);
    applyBgAnimation(settings.bgAnimation);
    applyBackground(settings.background);
  }

  // Helpers for color adjustment
  function adjustColor(hex, amount) {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amount));
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  function hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Open/close panel
  function openSettings() {
    if (!settingsPanel) return;
    settingsPanel.classList.add("open");
    settingsPanel.setAttribute("aria-hidden", "false");
    if (settingsToggle) settingsToggle.setAttribute("aria-expanded", "true");
  }

  function closeSettings() {
    if (!settingsPanel) return;
    settingsPanel.classList.remove("open");
    settingsPanel.setAttribute("aria-hidden", "true");
    if (settingsToggle) settingsToggle.setAttribute("aria-expanded", "false");
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", () => {
      if (settingsPanel && settingsPanel.classList.contains("open")) {
        closeSettings();
      } else {
        openSettings();
      }
    });
  }

  if (settingsClose) {
    settingsClose.addEventListener("click", closeSettings);
  }

  // Close panel when clicking outside
  document.addEventListener("click", (e) => {
    if (!settingsPanel || !settingsPanel.classList.contains("open")) return;
    const inside = settingsPanel.contains(e.target) || (settingsToggle && settingsToggle.contains(e.target));
    if (!inside) closeSettings();
  });

  // Color selection
  colorOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const settings = loadSettings();
      settings.accentColor = btn.dataset.color;
      saveSettings(settings);
      applySettings(settings);
      showToast("Accent color updated.", "success");
    });
  });

  // Mode toggle
  if (modeSwitch) {
    modeSwitch.addEventListener("click", () => {
      const settings = loadSettings();
      settings.lightMode = !settings.lightMode;
      saveSettings(settings);
      applySettings(settings);
    });
  }

  // Background animation toggle
  if (bgAnimSwitch) {
    bgAnimSwitch.addEventListener("click", () => {
      const settings = loadSettings();
      settings.bgAnimation = !settings.bgAnimation;
      saveSettings(settings);
      applySettings(settings);
    });
  }

  // Background selection
  bgOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const settings = loadSettings();
      settings.background = btn.dataset.bg;
      saveSettings(settings);
      applySettings(settings);
    });
  });

  // Reset
  if (resetSettings) {
    resetSettings.addEventListener("click", () => {
      saveSettings({ ...defaultSettings });
      applySettings({ ...defaultSettings });
      showToast("Settings reset to default.", "success");
    });
  }

  // Apply saved settings on load
  applySettings(loadSettings());
});
