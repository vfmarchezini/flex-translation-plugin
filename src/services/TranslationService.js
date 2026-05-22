/**
 * Translation Service using MyMemory Translation API
 * Free service with no API key required (10,000 words/day limit)
 */

const MYMEMORY_API = 'https://api.mymemory.translated.net/get';
const LANGUAGE_DETECTION_API = 'https://ws.detectlanguage.com/0.2/detect';

class TranslationService {
  /**
   * Detects language using simple heuristic (for demo purposes)
   * In production, use a proper language detection API or library
   * @param {string} text - Text to analyze
   * @returns {string} - Detected language code
   */
  static simpleLanguageDetect(text) {
    // Common Spanish words/patterns
    const spanishPatterns = /\b(hola|necesito|ayuda|pedido|gracias|por favor|buenos días|cómo|qué|dónde|cuándo)\b/i;
    // Common Portuguese words/patterns
    const portuguesePatterns = /\b(olá|preciso|ajuda|pedido|obrigado|por favor|bom dia|como|que|onde|quando)\b/i;
    // Common English words
    const englishPatterns = /\b(hello|need|help|order|thanks|please|good morning|how|what|where|when)\b/i;
    // Common French words
    const frenchPatterns = /\b(bonjour|besoin|aide|commande|merci|s'il vous plaît|comment|quoi|où|quand)\b/i;

    if (spanishPatterns.test(text)) return 'es';
    if (portuguesePatterns.test(text)) return 'pt';
    if (englishPatterns.test(text)) return 'en';
    if (frenchPatterns.test(text)) return 'fr';

    // Default to Spanish for demo scenario
    return 'es';
  }

  /**
   * Translates text from source language to target language
   * @param {string} text - Text to translate
   * @param {string} targetLang - Target language code (e.g., 'pt' for Portuguese)
   * @param {string} sourceLang - Source language code (default: 'auto' for auto-detection)
   * @returns {Promise<{translatedText: string, detectedLanguage: string, quality: number}>}
   */
  static async translate(text, targetLang = 'pt', sourceLang = 'auto') {
    if (!text || text.trim() === '') {
      return { translatedText: '', detectedLanguage: sourceLang, quality: 0 };
    }

    try {
      // If auto-detect, use simple heuristic
      let actualSourceLang = sourceLang;
      if (sourceLang === 'auto') {
        actualSourceLang = this.simpleLanguageDetect(text);
        console.log(`Auto-detected language: ${actualSourceLang}`);
      }

      // Don't translate if source and target are the same
      if (actualSourceLang === targetLang) {
        return {
          translatedText: text,
          detectedLanguage: actualSourceLang,
          quality: 1.0
        };
      }

      const encodedText = encodeURIComponent(text);
      const langPair = `${actualSourceLang}|${targetLang}`;
      const url = `${MYMEMORY_API}?q=${encodedText}&langpair=${langPair}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`MyMemory API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.responseStatus !== 200) {
        throw new Error(data.responseDetails || 'Translation failed');
      }

      return {
        translatedText: data.responseData.translatedText,
        detectedLanguage: actualSourceLang,
        quality: data.responseData.match || 0
      };
    } catch (error) {
      console.error('Translation error:', error);
      throw new Error(`Failed to translate text: ${error.message}`);
    }
  }

  /**
   * Detects the language of the given text
   * Note: MyMemory API handles detection automatically when using 'auto'
   * @param {string} text - Text to detect language
   * @returns {Promise<string>}
   */
  static async detectLanguage(text) {
    if (!text || text.trim() === '') {
      return 'unknown';
    }

    // MyMemory handles language detection automatically
    // We can infer by trying to translate with 'auto' source
    try {
      const result = await this.translate(text, 'en', 'auto');
      return result.detectedLanguage || 'auto';
    } catch (error) {
      console.error('Language detection error:', error);
      return 'unknown';
    }
  }

  /**
   * Gets supported languages
   * MyMemory supports major language pairs
   * @returns {Array<{code: string, name: string}>}
   */
  static getSupportedLanguages() {
    return [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Spanish' },
      { code: 'pt', name: 'Portuguese' },
      { code: 'fr', name: 'French' },
      { code: 'de', name: 'German' },
      { code: 'it', name: 'Italian' },
      { code: 'nl', name: 'Dutch' },
      { code: 'pl', name: 'Polish' },
      { code: 'ru', name: 'Russian' },
      { code: 'ja', name: 'Japanese' },
      { code: 'zh', name: 'Chinese' },
      { code: 'ar', name: 'Arabic' },
      { code: 'ko', name: 'Korean' },
      { code: 'sv', name: 'Swedish' },
      { code: 'da', name: 'Danish' },
      { code: 'fi', name: 'Finnish' },
      { code: 'no', name: 'Norwegian' }
    ];
  }

  /**
   * Translates Spanish to Portuguese-BR (demo scenario)
   * @param {string} text - Spanish text to translate
   * @returns {Promise<{translatedText: string, detectedLanguage: string}>}
   */
  static async translateSpanishToPortuguese(text) {
    return this.translate(text, 'pt', 'es');
  }

  /**
   * Auto-detects language and translates to Portuguese-BR
   * @param {string} text - Text to translate
   * @returns {Promise<{translatedText: string, detectedLanguage: string}>}
   */
  static async autoTranslateToPortuguese(text) {
    return this.translate(text, 'pt', 'auto');
  }
}

export default TranslationService;
