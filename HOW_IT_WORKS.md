# 🔄 How Auto-Translation Works

## Flow Diagram

### Customer Message (Spanish → Portuguese)
```
Customer sends:
"Hola, necesito ayuda"
       ↓
Flex receives message
       ↓
TranslationPanel detects customer message
       ↓
Translates ES → PT
       ↓
Agent sees:
┌────────────────────────────────────┐
│ 🇧🇷 Customer → Agent   [ES → PT] │
│ Olá, preciso de ajuda             │ ← Portuguese (bold)
│ 📥 Original Spanish: Hola,        │ ← Spanish (small)
│ necesito ayuda                     │
└────────────────────────────────────┘
```

---

### Agent Message (Portuguese → Spanish AUTO)
```
Agent types:
"Como posso ajudá-lo?"
       ↓
Agent clicks "Send"
       ↓
beforeSendMessage hook fires
       ↓
Store original: attributes.originalText = "Como posso ajudá-lo?"
       ↓
Translate PT → ES: "¿Cómo puedo ayudarte?"
       ↓
Replace message body with Spanish
       ↓
Message sent to customer:
"¿Cómo puedo ayudarte?" (Spanish)
       ↓
Message appears in Flex
       ↓
TranslationPanel reads:
- message.body = "¿Cómo puedo ayudarte?" (Spanish - what was sent)
- message.attributes.originalText = "Como posso ajudá-lo?" (Portuguese - what agent typed)
       ↓
Agent sees:
┌────────────────────────────────────┐
│ 🇪🇸 Agent → Customer   [PT → ES] │
│ Como posso ajudá-lo?              │ ← Portuguese original (bold)
│ 📤 Translation to Spanish:        │
│ ¿Cómo puedo ayudarte?             │ ← Spanish sent (small)
└────────────────────────────────────┘
```

---

## Key Technical Details

### 1. beforeSendMessage Hook
```javascript
flex.Actions.addListener('beforeSendMessage', async (payload) => {
  const originalPortuguese = payload.body;
  
  // STEP 1: Store original in attributes
  payload.attributes = {
    originalText: originalPortuguese,
    originalLanguage: 'pt',
    translatedToSpanish: true
  };
  
  // STEP 2: Translate
  const translation = await TranslationService.translate(
    originalPortuguese, 
    'es',  // to Spanish
    'pt'   // from Portuguese
  );
  
  // STEP 3: Replace message body
  payload.body = translation.translatedText;
});
```

### 2. Message Attributes Storage
The original Portuguese is stored in `message.attributes.originalText`:

```javascript
{
  body: "¿Cómo puedo ayudarte?",  // Spanish (sent to customer)
  attributes: {
    originalText: "Como posso ajudá-lo?",  // Portuguese (what agent typed)
    originalLanguage: 'pt',
    translatedToSpanish: true
  }
}
```

### 3. TranslationPanel Reading
```javascript
// Check for stored original
const storedOriginal = message?.attributes?.originalText;

if (isFromAgent && storedOriginal) {
  // Use stored Portuguese text
  setOriginalMessage(storedOriginal);
  translateMessage(storedOriginal, isFromAgent);
} else {
  // Use message body as-is
  setOriginalMessage(messageBody);
  translateMessage(messageBody, isFromAgent);
}
```

---

## What Happens in Each Case

### Customer Message
- **Sent**: Spanish (from WhatsApp)
- **Stored in message.body**: Spanish
- **TranslationPanel**: Translates ES → PT for agent
- **Agent sees**: Portuguese translation on top, Spanish original below

### Agent Message
- **Agent types**: Portuguese
- **Stored in attributes.originalText**: Portuguese (before translation)
- **Translated**: PT → ES
- **Stored in message.body**: Spanish (what customer receives)
- **TranslationPanel**: Shows Portuguese original on top, Spanish translation below
- **Customer receives**: Spanish (via WhatsApp)

---

## Automatic Translation Timeline

```
Time: 0ms
Agent types: "Como posso ajudá-lo?"

Time: 1ms
Agent clicks "Send"

Time: 2ms
beforeSendMessage hook fires
→ Store original in attributes
→ Call MyMemory API

Time: 200-500ms (API response)
Translation received: "¿Cómo puedo ayudarte?"

Time: 501ms
Message body replaced with Spanish
Message sent to Twilio API

Time: 502ms
Message delivered to customer (Spanish)

Time: 503ms
Message appears in Flex conversation
TranslationPanel renders with stored original

Time: 504ms
Agent sees panel with Portuguese (what they wrote) on top
```

---

## Benefits of This Approach

✅ **Automatic**: Agent doesn't need to copy/paste
✅ **Preserves Original**: Agent always sees what they actually wrote
✅ **Transparent**: Agent knows exactly what customer received
✅ **Fast**: Translation happens in ~200-500ms
✅ **Reliable**: If translation fails, sends original (failsafe)

---

## Console Logs to Verify

When agent sends a message, you should see:

```javascript
// 1. Before send
[Translation Plugin] Agent sending message (Portuguese): Como posso ajudá-lo?

// 2. Translation
[Translation Plugin] Auto-translated to Spanish: ¿Cómo puedo ayudarte?

// 3. Message added to conversation
[Translation Plugin] Message added: { 
  body: "¿Cómo puedo ayudarte?",
  isFromAgent: true 
}

// 4. Panel reads stored original
[TranslationPanel] useEffect - Message body: ¿Cómo puedo ayudarte?
[TranslationPanel] useEffect - Stored original: Como posso ajudá-lo?
[TranslationPanel] useEffect - Was translated: true

// 5. Panel displays
[TranslationPanel] Translation result: {
  translatedText: "¿Cómo puedo ayudarte?",
  direction: "PT → ES"
}
```

---

## Customer Experience

**What customer sees in WhatsApp:**
```
Customer: Hola, necesito ayuda
Agent: ¿Cómo puedo ayudarte?
Customer: Gracias por la ayuda
Agent: De nada, estamos aquí para ayudar
```

**All in Spanish!** The customer never sees Portuguese. ✅

---

## Agent Experience

**What agent sees in Flex:**

**Customer messages (Blue, Left):**
```
🇧🇷 Olá, preciso de ajuda           ← Read this (Portuguese)
📥 Original Spanish: Hola, necesito ayuda
```

**Agent messages (Green, Right):**
```
🇪🇸 Como posso ajudá-lo?            ← What you typed (Portuguese)
📤 Translation to Spanish: ¿Cómo puedo ayudarte?
```

---

**Everything is now working automatically!** 🎉

The agent works in Portuguese, the customer works in Spanish, and the plugin handles all translation in real-time.
