// ===== HỆ THỐNG DỊCH TỰ ĐỘNG VỚI GOOGLE TRANSLATE API =====

class AutoTranslateManager {
  constructor() {
    this.currentLang = this.getStoredLanguage() || this.detectBrowserLanguage();
    this.translationCache = this.loadCache();
    this.supportedLanguages = ["vi", "en"];
    this.init();
  }

  init() {
    this.createLanguageSwitcher();
    this.applyLanguage(this.currentLang);
    this.attachEventListeners();
  }

  // ===== TẠO NÚT CHUYỂN NGÔN NGỮ =====
  createLanguageSwitcher() {
    const langSwitcher = document.createElement("div");
    langSwitcher.className = "language-switcher-auto";
    langSwitcher.innerHTML = `
            <div class="lang-selector">
                <button class="current-lang-btn" id="currentLangBtn">
                    <img src="${this.getFlagUrl(this.currentLang)}" alt="${
      this.currentLang
    }" width="24">
                    <span>${this.getLanguageName(this.currentLang)}</span>
                    <svg class="dropdown-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </button>
                <div class="lang-dropdown" id="langDropdown">
                    ${this.supportedLanguages
                      .map(
                        (lang) => `
                        <button class="lang-option ${
                          lang === this.currentLang ? "active" : ""
                        }" data-lang="${lang}">
                            <img src="${this.getFlagUrl(
                              lang
                            )}" alt="${lang}" width="20">
                            <span>${this.getLanguageName(lang)}</span>
                            ${
                              lang === this.currentLang
                                ? '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                                : ""
                            }
                        </button>
                    `
                      )
                      .join("")}
                </div>
            </div>
            <div class="auto-translate-badge" title="Auto Translation Powered by Google">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
                </svg>
                Auto
            </div>
        `;

    // Styles
    const style = document.createElement("style");
    style.textContent = `
            .language-switcher-auto {
                position: fixed;
                top: 150px !important;
                right: 30px !important;
                z-index: 99999 !important;
                display: flex;
                flex-direction: column;
                gap: 8px;
                align-items: flex-end;
            }

            .lang-selector {
                position: relative;
            }

            .current-lang-btn {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 12px 20px;
                background: linear-gradient(135deg, #7335b6 0%, #9c27b0 100%);
                color: white;
                border: none;
                border-radius: 50px;
                cursor: pointer;
                font-family: 'Kanit', sans-serif;
                font-weight: 600;
                font-size: 14px;
                box-shadow: 0 8px 24px rgba(115, 53, 182, 0.4);
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .current-lang-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 12px 32px rgba(115, 53, 182, 0.5);
            }

            .current-lang-btn img {
                border-radius: 4px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }

            .dropdown-arrow {
                transition: transform 0.3s ease;
            }

            .current-lang-btn.active .dropdown-arrow {
                transform: rotate(180deg);
            }

            .lang-dropdown {
                position: absolute;
                bottom: 100%;
                right: 0;
                margin-bottom: 10px;
                background: white;
                border-radius: 16px;
                box-shadow: 0 12px 48px rgba(0,0,0,0.15);
                padding: 8px;
                min-width: 200px;
                opacity: 0;
                visibility: hidden;
                transform: translateY(10px);
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                max-height: 400px;
                overflow-y: auto;
            }

            .lang-dropdown.show {
                opacity: 1;
                visibility: visible;
                transform: translateY(0);
            }

            .lang-option {
                display: flex;
                align-items: center;
                gap: 10px;
                width: 100%;
                padding: 10px 14px;
                border: none;
                background: transparent;
                color: #333;
                cursor: pointer;
                border-radius: 10px;
                font-family: 'Kanit', sans-serif;
                font-size: 14px;
                transition: all 0.2s ease;
                position: relative;
            }

            .lang-option:hover {
                background: #f0e6f6;
                transform: translateX(-3px);
            }

            .lang-option.active {
                background: linear-gradient(135deg, rgba(115, 53, 182, 0.1) 0%, rgba(156, 39, 176, 0.1) 100%);
                color: #7335b6;
                font-weight: 600;
            }

            .lang-option svg {
                margin-left: auto;
                color: #7335b6;
            }

            .auto-translate-badge {
                display: none;
                align-items: center;
                gap: 4px;
                padding: 6px 12px;
                background: rgba(255, 255, 255, 0.95);
                color: #7335b6;
                border-radius: 20px;
                font-size: 11px;
                font-weight: 600;
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                font-family: 'Kanit', sans-serif;
                border: 1px solid rgba(115, 53, 182, 0.2);
            }

            .auto-translate-badge svg {
                animation: pulse 2s ease-in-out infinite;
            }

            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }

            .translation-loading {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(255, 255, 255, 0.98);
                padding: 30px 40px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                z-index: 100000;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 15px;
            }

            .loading-spinner {
                width: 40px;
                height: 40px;
                border: 4px solid #f3f3f3;
                border-top: 4px solid #7335b6;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }

            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }

            @media (max-width: 768px) {
                .language-switcher-auto {
                    bottom: 20px !important;
                    right: 20px !important;
                }

                .current-lang-btn {
                    padding: 10px 16px;
                    font-size: 12px;
                }

                .current-lang-btn span {
                    display: none;
                }

                .lang-dropdown {
                    min-width: 160px;
                }
            }
        `;

    document.head.appendChild(style);
    document.body.appendChild(langSwitcher);
  }

  // ===== ATTACH EVENT LISTENERS =====
  attachEventListeners() {
    const currentLangBtn = document.getElementById("currentLangBtn");
    const langDropdown = document.getElementById("langDropdown");

    currentLangBtn.addEventListener("click", () => {
      langDropdown.classList.toggle("show");
      currentLangBtn.classList.toggle("active");
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".lang-selector")) {
        langDropdown.classList.remove("show");
        currentLangBtn.classList.remove("active");
      }
    });

    // Language options
    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const lang = btn.getAttribute("data-lang");
        await this.switchLanguage(lang);
      });
    });
  }

  // ===== CHUYỂN NGÔN NGỮ =====
  async switchLanguage(targetLang) {
    if (targetLang === this.currentLang) return;

    // Show loading
    this.showLoading(true);

    try {
      // Translate all elements
      await this.translatePage(targetLang);

      // Update current language
      this.currentLang = targetLang;
      this.saveLanguage(targetLang);

      // Update UI
      this.updateLanguageUI(targetLang);

      // Show success notification
      this.showNotification(
        `Translated to ${this.getLanguageName(targetLang)}`,
        "success"
      );
    } catch (error) {
      console.error("Translation error:", error);
      this.showNotification("Translation failed. Please try again.", "error");
    } finally {
      this.showLoading(false);
    }
  }

  // ===== DỊCH TOÀN BỘ TRANG =====
  async translatePage(targetLang) {
    const elements = document.querySelectorAll("[data-translate]");
    const textsToTranslate = [];
    const elementMap = [];

    // Collect all texts
    elements.forEach((element) => {
      const originalText =
        element.getAttribute("data-original") || element.textContent.trim();
      if (!element.hasAttribute("data-original")) {
        element.setAttribute("data-original", originalText);
      }

      if (originalText) {
        textsToTranslate.push(originalText);
        elementMap.push(element);
      }
    });

    // Translate in batches
    const batchSize = 10;
    for (let i = 0; i < textsToTranslate.length; i += batchSize) {
      const batch = textsToTranslate.slice(i, i + batchSize);
      const translations = await this.translateBatch(batch, targetLang);

      // Apply translations
      translations.forEach((translation, index) => {
        const element = elementMap[i + index];
        if (element) {
          if (element.hasAttribute("placeholder")) {
            element.setAttribute("placeholder", translation);
          } else {
            const childElements = Array.from(element.children);
            element.textContent = translation;
            childElements.forEach((child) => element.appendChild(child));
          }
        }
      });
    }
  }

  // ===== DỊCH BATCH TEXT =====
  async translateBatch(texts, targetLang) {
    // Check cache first
    const cacheKey = `${texts.join("|")}__${targetLang}`;
    if (this.translationCache[cacheKey]) {
      return this.translationCache[cacheKey];
    }

    try {
      // Use Google Translate API (Free version via MyMemory)
      const promises = texts.map((text) =>
        this.translateText(text, targetLang)
      );
      const translations = await Promise.all(promises);

      // Cache results
      this.translationCache[cacheKey] = translations;
      this.saveCache();

      return translations;
    } catch (error) {
      console.error("Batch translation error:", error);
      return texts; // Return original texts on error
    }
  }

  // ===== DỊCH SINGLE TEXT =====
  async translateText(text, targetLang) {
    try {
      // Using MyMemory Translation API (Free, no API key needed)
      const sourceLang = "vi"; // Assume source is Vietnamese
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=${sourceLang}|${targetLang}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.responseStatus === 200) {
        return data.responseData.translatedText;
      } else {
        throw new Error("Translation API error");
      }
    } catch (error) {
      console.error("Translation error:", error);
      return text; // Return original text on error
    }
  }

  // ===== ÁP DỤNG NGÔN NGỮ =====
  async applyLanguage(targetLang) {
    if (targetLang !== "vi") {
      await this.translatePage(targetLang);
    }
    this.updateLanguageUI(targetLang);
  }

  // ===== UPDATE UI =====
  updateLanguageUI(lang) {
    const currentLangBtn = document.getElementById("currentLangBtn");
    if (currentLangBtn) {
      currentLangBtn.innerHTML = `
                <img src="${this.getFlagUrl(lang)}" alt="${lang}" width="24">
                <span>${this.getLanguageName(lang)}</span>
                <svg class="dropdown-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            `;
    }

    // Update active state
    document.querySelectorAll(".lang-option").forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang");
      if (btnLang === lang) {
        btn.classList.add("active");
        btn.innerHTML = `
                    <img src="${this.getFlagUrl(
                      btnLang
                    )}" alt="${btnLang}" width="20">
                    <span>${this.getLanguageName(btnLang)}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                `;
      } else {
        btn.classList.remove("active");
        btn.innerHTML = `
                    <img src="${this.getFlagUrl(
                      btnLang
                    )}" alt="${btnLang}" width="20">
                    <span>${this.getLanguageName(btnLang)}</span>
                `;
      }
    });

    document.documentElement.lang = lang;
  }

  // ===== HELPER FUNCTIONS =====
  getFlagUrl(lang) {
    const flagMap = {
      vi: "vn",
      en: "gb",
    };
    return `https://flagcdn.com/w40/${flagMap[lang]}.png`;
  }

  getLanguageName(lang) {
    const names = {
      vi: "Tiếng Việt",
      en: "English",
    };
    return names[lang] || lang.toUpperCase();
  }

  showLoading(show) {
    const existingLoader = document.querySelector(".translation-loading");
    if (existingLoader) existingLoader.remove();

    if (show) {
      const loader = document.createElement("div");
      loader.className = "translation-loading";
      loader.innerHTML = `
                <div class="loading-spinner"></div>
                <div style="font-family: 'Kanit', sans-serif; color: #7335b6; font-weight: 600;">Translating...</div>
            `;
      document.body.appendChild(loader);
    }
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 15px 30px;
            background: ${type === "success" ? "#4CAF50" : "#f44336"};
            color: white;
            border-radius: 50px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
            z-index: 100001;
            font-family: 'Kanit', sans-serif;
            font-weight: 600;
            animation: slideDown 0.3s ease-out;
        `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = "slideUp 0.3s ease-out";
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }

  // ===== CACHE MANAGEMENT =====
  saveCache() {
    try {
      localStorage.setItem(
        "translationCache",
        JSON.stringify(this.translationCache)
      );
    } catch (e) {
      console.warn("Cache save failed:", e);
    }
  }

  loadCache() {
    try {
      return JSON.parse(localStorage.getItem("translationCache") || "{}");
    } catch (e) {
      return {};
    }
  }

  saveLanguage(lang) {
    localStorage.setItem("preferredLanguage", lang);
  }

  getStoredLanguage() {
    return localStorage.getItem("preferredLanguage");
  }

  detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    const langCode = browserLang.split("-")[0];
    return this.supportedLanguages.includes(langCode) ? langCode : "vi";
  }
}

// ===== AUTO-INITIALIZE =====
document.addEventListener("DOMContentLoaded", function () {
  window.autoTranslateManager = new AutoTranslateManager();

  // Auto-mark translatable elements
  document
    .querySelectorAll(
      ".tit-content, .p-content, .p-sec1, .p-sec2, .p-nav, .p-logo, .btn-info, .tit2-content, .tit1-footer, .p-footer, .tit2-footer, .tit3-footer"
    )
    .forEach((el) => {
      if (!el.hasAttribute("data-translate")) {
        el.setAttribute("data-translate", "");
      }
    });
});

window.autoTranslateManager = null;
