# 🔄 Auto-Translating Agent Messages to Customer

## Current Behavior

**Right now, the plugin shows:**
- ✅ Customer messages (ES) → Agent sees Portuguese translation
- ✅ Agent messages (PT) → Agent sees Spanish translation **preview**

**What's NOT happening:**
- ❌ Agent messages are NOT automatically sent in Spanish to the customer
- Agent still sends Portuguese to customer (unless you copy/paste the translation)

## Why?

The `beforeSendMessage` hook can modify the message **before it's sent**, but this causes an issue:
- The message gets replaced with Spanish BEFORE the TranslationPanel sees it
- So the panel can't show "what you wrote" vs "what was sent"
- Both would show the same Spanish text (confusing!)

## Solution Options

### Option 1: Manual Copy/Paste (Current - Simple)

**How it works:**
1. Agent types in Portuguese: "Como posso ajudá-lo?"
2. Agent sees translation preview: "¿Cómo puedo ayudarte?"
3. Agent **copies the Spanish translation**
4. Agent **pastes** into message box and sends

**Pros:**
- ✅ Simple, no server setup
- ✅ Agent has full control
- ✅ Clear what's being sent

**Cons:**
- ❌ Manual work required
- ❌ Extra steps

---

### Option 2: Server-Side Translation (Recommended for Production)

Use **Twilio Functions** or **Studio Flow** to automatically translate outgoing messages.

#### A. Twilio Functions Approach

**Create a Twilio Function:**

```javascript
// Twilio Function: translate-outbound-message
exports.handler = async function(context, event, callback) {
  const fetch = require('node-fetch');
  
  const messageBody = event.Body;
  const fromNumber = event.From;
  const toNumber = event.To;
  
  try {
    // Translate Portuguese to Spanish
    const encodedText = encodeURIComponent(messageBody);
    const url = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=pt|es`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    const translatedText = data.responseData.translatedText;
    
    // Send translated message via Twilio
    const client = context.getTwilioClient();
    await client.messages.create({
      body: translatedText,
      from: fromNumber,
      to: toNumber
    });
    
    return callback(null, { success: true, translatedText });
  } catch (error) {
    console.error('Translation error:', error);
    return callback(error);
  }
};
```

**Configure in Flex:**
- Set this Function as your outbound message handler
- All agent messages automatically translate before sending

---

#### B. Studio Flow Approach

**Create a Studio Flow:**

1. **Trigger**: On Message Received (from agent)
2. **HTTP Request**: Call MyMemory API
   - URL: `https://api.mymemory.translated.net/get?q={{trigger.message.Body}}&langpair=pt|es`
   - Method: GET
3. **Parse JSON**: Extract `responseData.translatedText`
4. **Send Message**: Send translated text to customer

---

### Option 3: Hybrid Approach (Best UX)

Combine both:
1. **Plugin shows preview** (what you have now)
2. **Add "Send Translated" button** in the panel
3. Button copies Spanish to message box
4. Agent can edit if needed, then sends

**Update TranslationPanel.jsx:**

```jsx
{isFromAgent && translation && (
  <button
    onClick={() => {
      // Copy translation to clipboard
      navigator.clipboard.writeText(translation.translatedText);
      // Or better: inject into Flex message input
      flex.Actions.invokeAction('SetInputText', {
        body: translation.translatedText,
        conversationSid: props.conversationSid
      });
    }}
    style={{
      marginTop: '8px',
      padding: '8px 16px',
      backgroundColor: '#1976d2',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '600'
    }}
  >
    📤 Use Spanish Translation
  </button>
)}
```

---

## Recommendation

**For Demo/POC:**
- Keep current setup (preview only)
- Agent manually copies Spanish translation

**For Production:**
- Implement Option 2 (Server-Side Translation)
- Use Twilio Functions for automatic translation
- No manual work required

---

## Quick Fix: Enable Auto-Replace (Not Recommended)

If you absolutely need auto-translation NOW, you can re-enable the `beforeSendMessage` hook, but with a flag to track the original:

```javascript
// In IxnTranslationNewPlugin.js
flex.Actions.addListener('beforeSendMessage', async (payload, abortFunction) => {
  try {
    const messageBody = payload.body;
    
    // Skip if already translated
    if (payload.attributes?.translated) {
      return;
    }
    
    console.log('[Translation Plugin] Agent sending message:', messageBody);
    
    // Translate Portuguese to Spanish
    const translation = await TranslationService.translate(messageBody, 'es', 'pt');
    
    console.log('[Translation Plugin] Auto-translated to Spanish:', translation.translatedText);
    
    // Store original in attributes
    payload.attributes = {
      ...payload.attributes,
      translated: true,
      originalLanguage: 'pt',
      originalText: messageBody
    };
    
    // Replace with translation
    payload.body = translation.translatedText;
    
  } catch (error) {
    console.error('[Translation Plugin] Auto-translation failed:', error);
  }
});
```

Then update TranslationPanel to read from attributes:

```javascript
const originalMessage = message?.attributes?.originalText || messageBody;
```

**Warning:** This approach has timing issues and race conditions. Server-side is much more reliable.

---

## Current Status

✅ **Working:** Translation preview for both directions
✅ **Working:** Visual distinction (blue/green, left/right)
✅ **Working:** Agent sees what they wrote in Portuguese
✅ **Working:** Agent sees Spanish translation preview

⏳ **Not Implemented:** Automatic sending of Spanish translation
💡 **Recommended:** Use Twilio Functions for production auto-translation

---

The plugin now correctly shows the agent's original Portuguese message on top! 🎉
