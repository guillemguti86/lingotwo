/**
 * I18nManager — Modern, scalable internationalization system
 * 
 * Features:
 * - Loads translations from separate JSON files (only the needed language)
 * - Automatic fallback to English if a translation is missing
 * - MutationObserver for automatic translation of dynamically added content
 * - localStorage caching for better performance
 * - Supports both static (data-i18n) and dynamic (data-i18n-dynamic) attributes
 */

class I18nManager {
  constructor(defaultLang = 'en', localesPath = './locales') {
    this.defaultLang = defaultLang;
    this.localesPath = localesPath;
    this.currentLang = localStorage.getItem('lp_lang') || defaultLang;
    this.translations = {};
    this.fallbackTranslations = {}; // English as fallback
    this.observer = null;
    this.isLoading = false;
  }

  /**
   * Initialize the i18n system
   * Loads the current language and sets up the MutationObserver
   */
  async init() {
    try {
      // Load English as fallback first
      await this.loadLanguage(this.defaultLang);
      this.fallbackTranslations = { ...this.translations };

      // Load current language if different from default
      if (this.currentLang !== this.defaultLang) {
        await this.loadLanguage(this.currentLang);
      }

      // Apply translations to the page
      this.applyTranslations();

      // Set up MutationObserver for dynamic content
      this.setupMutationObserver();

      // Update document language and direction
      this.updateDocumentLanguage();

      console.log(`✓ i18n initialized with language: ${this.currentLang}`);
    } catch (error) {
      console.error('Failed to initialize i18n:', error);
    }
  }

  /**
   * Load a language JSON file
   */
  async loadLanguage(lang) {
    try {
      const response = await fetch(`${this.localesPath}/${lang}.json`);
      if (!response.ok) throw new Error(`Language file not found: ${lang}`);
      this.translations = await response.json();
    } catch (error) {
      console.warn(`Could not load language ${lang}:`, error.message);
      if (lang !== this.defaultLang) {
        console.warn(`Falling back to ${this.defaultLang}`);
        this.translations = this.fallbackTranslations;
      }
    }
  }

  /**
   * Get a translation key with fallback support
   */
  t(key, defaultValue = key) {
    // Try current language
    if (this.translations[key]) return this.translations[key];
    
    // Try fallback (English)
    if (this.fallbackTranslations[key]) return this.fallbackTranslations[key];
    
    // Return default or key itself
    return defaultValue;
  }

  /**
   * Change the current language
   */
  async setLanguage(lang) {
    if (this.currentLang === lang) return;

    this.isLoading = true;
    try {
      await this.loadLanguage(lang);
      this.currentLang = lang;
      localStorage.setItem('lp_lang', lang);
      
      this.applyTranslations();
      this.updateDocumentLanguage();
      
      // Dispatch custom event for external listeners
      window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
      
      console.log(`✓ Language changed to: ${lang}`);
    } catch (error) {
      console.error(`Failed to change language to ${lang}:`, error);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Apply translations to all elements with i18n attributes
   */
  applyTranslations() {
    // Static translations (data-i18n)
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const text = this.t(key);
      
      if (el.tagName === 'TITLE') {
        document.title = text;
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    });

    // Attribute translations (data-i18n-attr="attr:key")
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const [attr, key] = el.dataset.i18nAttr.split(':');
      el.setAttribute(attr, this.t(key));
    });

    // Dynamic translations (data-i18n-dynamic)
    document.querySelectorAll('[data-i18n-dynamic]').forEach(el => {
      this.applyDynamicTranslation(el);
    });
  }

  /**
   * Apply dynamic translation based on type
   */
  applyDynamicTranslation(el) {
    const type = el.dataset.i18nDynamic;

    if (type === 'greeting') {
      el.textContent = this.getGreeting() + ' 👋';
    } else if (type === 'date') {
      el.textContent = this.formatDate();
    } else if (type === 'plan') {
      const plan = el.dataset.value || 'free';
      el.textContent = this.t(plan + '_plan');
    } else if (type === 'streak_status') {
      const status = el.dataset.value || 'start';
      el.textContent = this.t(status);
    } else if (type === 'goals_count') {
      const count = el.dataset.value || '0';
      el.textContent = count + this.t('goals_done');
    } else if (['g1', 'g2', 'g3'].includes(type)) {
      if (!el.classList.contains('done')) {
        el.textContent = this.t(type);
      }
    }
  }

  /**
   * Get greeting based on time of day
   */
  getGreeting() {
    const hour = new Date().getHours();
    const key = hour < 12 ? 'greeting_morning' : hour < 18 ? 'greeting_afternoon' : 'greeting_evening';
    return this.t(key);
  }

  /**
   * Format date with translated day and month names
   */
  formatDate() {
    const now = new Date();
    const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
    
    const weekday = this.t('weekday_' + weekdays[now.getDay()]);
    const month = this.t('month_' + months[now.getMonth()]);
    
    return `${weekday}, ${month} ${now.getDate()}`;
  }

  /**
   * Format time ago (e.g., "2h ago")
   */
  timeAgo(dateStr) {
    const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
    if (diff < 60) return this.t('time_just_now');
    if (diff < 3600) return Math.floor(diff / 60) + this.t('time_m_ago');
    if (diff < 86400) return Math.floor(diff / 3600) + this.t('time_h_ago');
    return Math.floor(diff / 86400) + this.t('time_d_ago');
  }

  /**
   * Set up MutationObserver to automatically translate new DOM nodes
   */
  setupMutationObserver() {
    const config = {
      childList: true,
      subtree: true,
      attributes: false,
      characterData: false
    };

    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) { // Element node
              // Translate the added node and its children
              this.translateNode(node);
            }
          });
        }
      });
    });

    this.observer.observe(document.body, config);
  }

  /**
   * Translate a specific node and its children
   */
  translateNode(node) {
    // Translate the node itself if it has i18n attributes
    if (node.hasAttribute && node.hasAttribute('data-i18n')) {
      const key = node.getAttribute('data-i18n');
      node.textContent = this.t(key);
    }

    if (node.hasAttribute && node.hasAttribute('data-i18n-attr')) {
      const [attr, key] = node.getAttribute('data-i18n-attr').split(':');
      node.setAttribute(attr, this.t(key));
    }

    if (node.hasAttribute && node.hasAttribute('data-i18n-dynamic')) {
      this.applyDynamicTranslation(node);
    }

    // Translate children
    if (node.querySelectorAll) {
      node.querySelectorAll('[data-i18n], [data-i18n-attr], [data-i18n-dynamic]').forEach(el => {
        if (el.hasAttribute('data-i18n')) {
          const key = el.getAttribute('data-i18n');
          el.textContent = this.t(key);
        }
        if (el.hasAttribute('data-i18n-attr')) {
          const [attr, key] = el.getAttribute('data-i18n-attr').split(':');
          el.setAttribute(attr, this.t(key));
        }
        if (el.hasAttribute('data-i18n-dynamic')) {
          this.applyDynamicTranslation(el);
        }
      });
    }
  }

  /**
   * Update document language and direction
   */
  updateDocumentLanguage() {
    document.documentElement.lang = this.currentLang;
    document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
  }

  /**
   * Destroy the observer when no longer needed
   */
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// Export for use in modules or as global
if (typeof module !== 'undefined' && module.exports) {
  module.exports = I18nManager;
}