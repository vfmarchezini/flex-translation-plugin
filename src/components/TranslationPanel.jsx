import React, { useState, useEffect } from 'react';
import TranslationService from '../services/TranslationService';

/**
 * Translation Panel Component for Twilio Flex
 * Customer messages (Spanish): Shows Portuguese translation on top
 * Agent messages (Portuguese): Shows Spanish translation on top
 */
const TranslationPanel = ({ message }) => {
  const [translation, setTranslation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [originalMessage, setOriginalMessage] = useState('');
  const [translatedMessage, setTranslatedMessage] = useState('');
  const [processed, setProcessed] = useState(false);

  useEffect(() => {
    // If already processed this message, don't process again
    if (processed && translation) {
      return;
    }

    // Try multiple paths to find the message body
    const messageBody = message?.body || message?.source?.body || message?.state?.body;
    const isFromAgent = message?.isFromMe || message?.source?.isFromMe || false;

    console.log('[TranslationPanel] Body:', messageBody?.substring(0, 50), 'IsAgent:', isFromAgent, 'CacheSize:', window.translationCache?.size);

    if (messageBody) {
      if (isFromAgent) {
        // Agent message: Check cache for original Portuguese
        const cached = window.translationCache?.get(messageBody);

        if (cached && cached.originalPortuguese) {
          // Found in cache! Use stored original
          console.log('[TranslationPanel] ✓ Cache hit: PT→ES');

          setProcessed(true);
          setOriginalMessage(cached.originalPortuguese);
          setTranslatedMessage(messageBody);
          setTranslation({
            translatedText: messageBody,
            detectedLanguage: 'pt',
            direction: 'PT → ES',
            targetLabel: 'Español',
            icon: '🇪🇸'
          });
          setLoading(false);

          // Remove from cache after use
          window.translationCache.delete(messageBody);
        } else if (!processed) {
          // Not in cache - old message, just show Spanish (only once)
          console.log('[TranslationPanel] ✗ Cache miss: old message');

          setProcessed(true);
          setOriginalMessage(messageBody);
          setTranslatedMessage(messageBody);
          setTranslation({
            translatedText: messageBody,
            detectedLanguage: 'es',
            direction: 'PT → ES',
            targetLabel: 'Español',
            icon: '🇪🇸'
          });
          setLoading(false);
        }
      } else if (!processed) {
        // Customer message: Needs translation ES → PT (only once)
        setProcessed(true);
        setOriginalMessage(messageBody);
        translateMessage(messageBody, isFromAgent);
      }
    }
  }, [message, processed, translation]);

  const translateMessage = async (text, isFromAgent) => {
    setLoading(true);
    setError(null);

    try {
      let result;
      if (isFromAgent) {
        result = await TranslationService.translate(text, 'es', 'pt');
        result.direction = 'PT → ES';
        result.targetLabel = 'Español';
        result.icon = '🇪🇸';
      } else {
        result = await TranslationService.translateSpanishToPortuguese(text);
        result.direction = 'ES → PT';
        result.targetLabel = 'Português (BR)';
        result.icon = '🇧🇷';
      }
      setTranslation(result);
    } catch (err) {
      setError(err.message);
      console.error('[TranslationPanel] Translation error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Check if this is an agent message
  const isFromAgent = message?.isFromMe || message?.source?.isFromMe || false;

  // Different styles for customer vs agent messages
  const styles = {
    // Customer message container (blue theme, left-aligned)
    customerContainer: {
      padding: '12px',
      backgroundColor: '#e3f2fd',
      borderRadius: '8px',
      marginBottom: '8px',
      border: '1px solid #90caf9',
      borderLeft: '4px solid #1976d2',
      marginRight: '40px' // Push to left
    },
    // Agent message container (green theme, right-aligned)
    agentContainer: {
      padding: '12px',
      backgroundColor: '#f1f8e9',
      borderRadius: '8px',
      marginBottom: '8px',
      border: '1px solid #aed581',
      borderRight: '4px solid #689f38',
      marginLeft: '40px' // Push to right
    },
    // Original text (what was typed) - prominent for agent
    original: {
      padding: '10px 12px',
      backgroundColor: '#fff',
      borderRadius: '6px',
      fontSize: '14px',
      color: '#2e7d32',
      fontWeight: '600',
      marginBottom: '8px',
      lineHeight: '1.5',
      border: '1px solid #c5e1a5'
    },
    // Translated text - prominent for customer
    translated: {
      padding: '10px 12px',
      backgroundColor: '#fff',
      borderRadius: '6px',
      fontSize: '14px',
      color: '#1565c0',
      fontWeight: '600',
      marginBottom: '8px',
      lineHeight: '1.5',
      border: '1px solid #bbdefb'
    },
    // Subtitle text (smaller, less prominent)
    subtitle: {
      padding: '8px 12px',
      backgroundColor: 'transparent',
      fontSize: '12px',
      color: '#666',
      fontStyle: 'italic',
      lineHeight: '1.4'
    },
    divider: {
      height: '1px',
      backgroundColor: '#e0e0e0',
      margin: '8px 0'
    },
    // Customer header (blue)
    customerHeader: {
      fontSize: '11px',
      color: '#1976d2',
      marginBottom: '6px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    // Agent header (green)
    agentHeader: {
      fontSize: '11px',
      color: '#2e7d32',
      marginBottom: '6px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    badge: {
      fontSize: '10px',
      backgroundColor: '#ff9800',
      color: '#fff',
      padding: '2px 6px',
      borderRadius: '10px',
      fontWeight: '600'
    },
    loading: {
      fontStyle: 'italic',
      fontSize: '12px',
      padding: '8px',
      color: '#666'
    },
    error: {
      color: '#d32f2f',
      fontSize: '12px',
      padding: '8px',
      backgroundColor: '#ffebee',
      borderRadius: '4px'
    },
    icon: {
      fontSize: '14px'
    }
  };

  // Try multiple paths to find the message body
  const messageBody = message?.body || message?.source?.body || message?.state?.body;

  if (!messageBody) {
    return null;
  }

  // Choose container and header style based on message sender
  const containerStyle = isFromAgent ? styles.agentContainer : styles.customerContainer;
  const headerStyle = isFromAgent ? styles.agentHeader : styles.customerHeader;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <span style={styles.icon}>{translation?.icon || '🌐'}</span>
        <span>{isFromAgent ? 'Agent → Customer' : 'Customer → Agent'}</span>
        {translation?.direction && (
          <span style={styles.badge}>{translation.direction}</span>
        )}
      </div>

      {loading && <div style={styles.loading}>Translating...</div>}

      {error && <div style={styles.error}>Translation error: {error}</div>}

      {translation && !loading && (
        <>
          {isFromAgent ? (
            // AGENT MESSAGE: Show original Portuguese on TOP, Spanish translation below
            <>
              <div style={styles.original}>
                {originalMessage}
              </div>
              <div style={styles.divider}></div>
              <div style={styles.subtitle}>
                📤 Sent to customer (Spanish): {translatedMessage || translation.translatedText}
              </div>
            </>
          ) : (
            // CUSTOMER MESSAGE: Show Portuguese translation on TOP, Spanish original below
            <>
              <div style={styles.translated}>
                {translation.translatedText}
              </div>
              <div style={styles.divider}></div>
              <div style={styles.subtitle}>
                📥 Original Spanish: {originalMessage}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default TranslationPanel;
