# 📱 WhatsApp Testing Guide

## Why Translation Might Not Show

When testing with WhatsApp, the translation panel might not appear due to how Flex handles WhatsApp messages. Here's how to debug and fix it.

## 🔍 Debugging Steps

### Step 1: Check Browser Console

Open Developer Tools (F12) in your browser and look for:

```javascript
// Should see these logs when a message arrives
[IxnTranslationNewPlugin] Starting initialization...
[Translation Plugin] Message received: { body: "...", isFromMe: false }
[TranslationPanel] Message: { body: "...", isFromMe: false }
```

### Step 2: Check Message Structure

WhatsApp messages might have a different structure. Add this to check:

```javascript
// In browser console:
// When you receive a message, type:
console.log(manager.store.getState().flex.chat.channels);
```

### Step 3: Verify Plugin is Loaded

In browser console, check if plugin is active:

```javascript
// Should return the plugin
window.Twilio.Flex.Plugins
```

## 🐛 Common WhatsApp Issues

### Issue 1: Message Structure Different

WhatsApp messages might use different properties:

**Solution**: Check console logs to see actual message structure:
```javascript
[Translation Plugin] Message received: {
  body: "Hola",
  isFromMe: false,  // ← Check this value
  author: "whatsapp:+1234567890",
  source: { ... }
}
```

### Issue 2: Plugin Not Rendering

The `MessageListItem.Content` might not work with WhatsApp.

**Alternative Approach**: Try `MessageList.Item` instead:

```javascript
// In IxnTranslationNewPlugin.js
flex.MessageList.Item.replace(
  <CustomMessageItem key="custom-message" />,
  { sortOrder: 1 }
);
```

### Issue 3: Channels Not Loading

WhatsApp channel might not be active.

**Check**:
```javascript
// In browser console
manager.store.getState().flex.chat.channels
```

## ✅ Quick Test

### Test Without WhatsApp First

1. **Use Flex Webchat** (simpler to test)
   - Go to Flex UI
   - Find Webchat demo channel
   - Send test message
   - Check if translation appears

2. **Check Console Logs**
   ```javascript
   // Should see:
   [Translation Plugin] Message added: { body: "test", isFromAgent: false }
   [TranslationPanel] Translation: { translatedText: "...", direction: "ES → PT" }
   ```

3. **If Webchat Works**
   - Plugin code is correct
   - Issue is WhatsApp-specific
   - Continue debugging with WhatsApp

## 🔧 WhatsApp-Specific Fix

If translation doesn't show for WhatsApp, update the plugin condition:

### Option A: Show for ALL Messages (Debug Mode)

```javascript
// In IxnTranslationNewPlugin.js
flex.MessageListItem.Content.add(
  <TranslationPanel key="translation-panel" />,
  {
    sortOrder: -1,
    // Remove the 'if' condition temporarily to see ALL messages
  }
);
```

### Option B: Check Channel Type

```javascript
flex.MessageListItem.Content.add(
  <TranslationPanel key="translation-panel" />,
  {
    sortOrder: -1,
    if: (props) => {
      // Log to see what's available
      console.log('[Translation Plugin] Props:', props);
      console.log('[Translation Plugin] Channel:', props.channelSid);
      console.log('[Translation Plugin] Message:', props.message);
      
      // Show for all messages (for now)
      return true;
    }
  }
);
```

### Option C: Target WhatsApp Channel Only

```javascript
flex.MessageListItem.Content.add(
  <TranslationPanel key="translation-panel" />,
  {
    sortOrder: -1,
    if: (props) => {
      // Check if it's a WhatsApp channel
      const isWhatsApp = props.message?.source?.author?.includes('whatsapp:');
      console.log('[Translation Plugin] Is WhatsApp:', isWhatsApp);
      return isWhatsApp;
    }
  }
);
```

## 📊 Expected Console Output

### When Plugin Loads
```
[IxnTranslationNewPlugin] Starting initialization...
[IxnTranslationNewPlugin] Initialized! Bidirectional translation enabled:
  - Customer (ES) → Agent sees (PT)
  - Agent (PT) → Customer automatically sends (ES)
```

### When Customer Message Arrives (WhatsApp)
```
[Translation Plugin] Message received: {
  body: "Hola, necesito ayuda",
  isFromMe: false,
  author: "whatsapp:+5511999999999"
}
[Translation Plugin] Message added: { body: "Hola, necesito ayuda", isFromAgent: false }
[TranslationPanel] Message: { body: "Hola, necesito ayuda", isFromMe: false }
[TranslationPanel] Translation: {
  translatedText: "Olá, preciso de ajuda",
  direction: "ES → PT",
  icon: "🇧🇷"
}
```

### When Agent Sends Message
```
[Translation Plugin] Agent sending message: "Como posso ajudá-lo?"
[Translation Plugin] Auto-translated to Spanish: "¿Cómo puedo ayudarte?"
```

## 🎯 Test Checklist

- [ ] Plugin dev server is running
- [ ] Browser console is open (F12)
- [ ] Refresh Flex UI after starting plugin
- [ ] See initialization logs in console
- [ ] Send test WhatsApp message
- [ ] See message logs in console
- [ ] Translation panel appears
- [ ] Reply as agent (Portuguese)
- [ ] Message auto-translates to Spanish

## 🚨 If Nothing Works

### Nuclear Option: Debug Component

Create a simple debug component to see what's happening:

```javascript
// In IxnTranslationNewPlugin.js
const DebugPanel = ({ message }) => {
  console.log('[DebugPanel] Rendering with message:', message);
  
  return (
    <div style={{
      padding: '10px',
      backgroundColor: 'yellow',
      border: '2px solid red',
      margin: '5px'
    }}>
      <strong>DEBUG:</strong> {message?.body || 'No message'}
    </div>
  );
};

// Add this instead of TranslationPanel
flex.MessageListItem.Content.add(
  <DebugPanel key="debug-panel" />,
  { sortOrder: -1 }
);
```

If you see the yellow box, the plugin is working and rendering. If not, there's a plugin loading issue.

## 📞 WhatsApp Message Flow

```
WhatsApp Customer
       ↓
"Hola, necesito ayuda"
       ↓
Twilio WhatsApp API
       ↓
Twilio Flex (WebSocket)
       ↓
React Component (MessageListItem)
       ↓
Translation Plugin (TranslationPanel)
       ↓
MyMemory API
       ↓
Display: "Olá, preciso de ajuda"
```

## 🔧 Hot Reload

The plugin supports hot reload. When you save changes:

1. **Webpack recompiles** (~5 seconds)
2. **Browser auto-refreshes** plugin code
3. **No need to restart** Twilio CLI
4. **Check console** for new logs

Just save your changes and wait for:
```
✔ webpack compiled successfully
```

## 💡 Pro Tips

1. **Keep Console Open**: Always have browser console visible when testing
2. **Test in Steps**: First webchat, then WhatsApp
3. **Check Logs First**: Logs tell you what's happening
4. **Simplify**: Remove conditions to see if component renders at all
5. **Incremental**: Add features back one at a time

---

**Need help?** Share the console logs and I can help debug! 🔍
