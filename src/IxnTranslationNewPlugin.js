import React from 'react';
import { FlexPlugin } from '@twilio/flex-plugin';
import TranslationPanel from './components/TranslationPanel';
import TranslationService from './services/TranslationService';

const PLUGIN_NAME = 'IxnTranslationNewPlugin';

// Store original messages temporarily (keyed by Spanish translation)
window.translationCache = window.translationCache || new Map();

export default class IxnTranslationNewPlugin extends FlexPlugin {
  constructor() {
    super(PLUGIN_NAME);
  }

  /**
   * This code is run when your plugin is being started
   * Use this to modify any UI components or attach to the actions framework
   *
   * @param flex { typeof import('@twilio/flex-ui') }
   */
  async init(flex, manager) {
    console.log(`[${PLUGIN_NAME}] Starting initialization...`);

    // Add translation panel to ALL messages (both customer and agent)
    // Customer messages: Spanish → Portuguese
    // Agent messages: Portuguese → Spanish
    flex.MessageListItem.Content.add(
      <TranslationPanel key="translation-panel" />,
      {
        sortOrder: -1,
        if: () => true
      }
    );

    // Optional: Listen for messages (disabled to reduce logging)
    // manager.events.addListener('afterMessageAdded', async (message) => {
    //   // Handle message events if needed
    // });

    // Auto-translate agent messages before sending to customer
    flex.Actions.addListener('beforeSendMessage', async (payload) => {
      try {
        const originalPortuguese = payload.body;

        console.log('[Translation Plugin] ===== BEFORE SEND =====');
        console.log('[Translation Plugin] Original Portuguese:', originalPortuguese);

        // Translate Portuguese to Spanish
        const translation = await TranslationService.translate(originalPortuguese, 'es', 'pt');
        const spanishTranslation = translation.translatedText;

        console.log('[Translation Plugin] Translated to Spanish:', spanishTranslation);

        // Store in global cache (keyed by Spanish text)
        window.translationCache.set(spanishTranslation, {
          originalPortuguese: originalPortuguese,
          spanishTranslation: spanishTranslation,
          timestamp: Date.now()
        });

        console.log('[Translation Plugin] Stored in cache:', spanishTranslation, '→', originalPortuguese);
        console.log('[Translation Plugin] Cache size:', window.translationCache.size);

        // Replace message body with Spanish translation
        payload.body = spanishTranslation;

        console.log('[Translation Plugin] ===== END BEFORE SEND =====');

        // Clean old cache entries (older than 5 minutes)
        const fiveMinutesAgo = Date.now() - (5 * 60 * 1000);
        for (const [key, value] of window.translationCache.entries()) {
          if (value.timestamp < fiveMinutesAgo) {
            window.translationCache.delete(key);
          }
        }

      } catch (error) {
        console.error('[Translation Plugin] Auto-translation failed, sending original:', error);
      }
    });

    console.log(`[${PLUGIN_NAME}] Initialized! Bidirectional translation enabled:`);
    console.log('  - Customer (ES) → Agent sees (PT) translation');
    console.log('  - Agent (PT) → Customer receives (ES) automatically');
  }
}
