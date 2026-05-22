# 🔄 Bidirectional Translation - How It Works

## Overview

The plugin now provides **fully automatic bidirectional translation** between Spanish and Portuguese-BR.

## 🎯 Translation Flow

### Customer → Agent (Spanish to Portuguese)
```
Customer types (Spanish):     "Hola, necesito ayuda"
                                     ↓
Agent sees (Portuguese):      "Olá, preciso de ajuda"
```

### Agent → Customer (Portuguese to Spanish)
```
Agent types (Portuguese):     "Como posso ajudá-lo?"
                                     ↓
Customer receives (Spanish):  "¿Cómo puedo ayudarte?"
```

## ✨ Key Features

### 1. **Customer Messages (Spanish → Portuguese)**
- ✅ Customer sends in Spanish
- ✅ Agent sees Portuguese translation **on top**
- ✅ Original Spanish shown below
- ✅ Automatic, no clicking needed

### 2. **Agent Messages (Portuguese → Spanish)**
- ✅ Agent types in Portuguese
- ✅ Message **automatically translated** to Spanish before sending
- ✅ Customer receives Spanish
- ✅ Agent also sees translation preview

### 3. **Auto-Translation Before Send**
```javascript
// When agent clicks "Send", the plugin:
1. Captures the Portuguese message
2. Translates to Spanish
3. Sends Spanish version to customer
```

## 📱 Visual Examples

### Customer Message View (Agent Side)

```
┌──────────────────────────────────────────┐
│ 🇧🇷 Português (BR)         [ES → PT]    │
├──────────────────────────────────────────┤
│  Olá, preciso de ajuda com meu pedido   │ ← Portuguese (Agent sees)
├──────────────────────────────────────────┤
│  Original: Hola, necesito ayuda con mi  │ ← Spanish (Original)
│  pedido                                  │
└──────────────────────────────────────────┘
```

### Agent Message View (Agent Side)

```
┌──────────────────────────────────────────┐
│ 🇪🇸 Español                [PT → ES]    │
├──────────────────────────────────────────┤
│  ¿Cómo puedo ayudarte?                  │ ← Spanish (Sent to customer)
├──────────────────────────────────────────┤
│  Original: Como posso ajudá-lo?         │ ← Portuguese (What agent typed)
└──────────────────────────────────────────┘
```

## 🔧 Technical Details

### Translation Rules

| From | To | Direction | When |
|------|-----|-----------|------|
| Customer (ES) | Agent (PT) | ES → PT | Message received |
| Agent (PT) | Customer (ES) | PT → ES | Before send |

### Console Logs

The plugin logs all translations:

```javascript
// Customer message
[Translation Plugin] Message added: { body: "Hola", isFromAgent: false }
[Translation Plugin] Customer message translated to Portuguese: "Olá"
[Translation Plugin] Quality score: 1.0

// Agent message
[Translation Plugin] Agent sending message: "Como posso ajudá-lo?"
[Translation Plugin] Auto-translated to Spanish: "¿Cómo puedo ayudarte?"
```

### Message Detection

```javascript
// Check if message is from agent
const isAgentMessage = message.isFromMe === true;

// Customer messages: translate ES → PT
// Agent messages: translate PT → ES
```

## 🎨 UI Components

### TranslationPanel.jsx
- Shows translation for ALL messages
- Customer messages: 🇧🇷 Portuguese on top
- Agent messages: 🇪🇸 Spanish on top
- Always shows original below

### IxnTranslationNewPlugin.js
- Hooks into message display
- Hooks into "beforeSendMessage" action
- Auto-translates before sending

## 🧪 Testing

### Test Flow

1. **Start Plugin**
   ```bash
   cd /Users/vmarchezini/plugin-ixn-translation-new
   twilio flex:plugins:start
   ```

2. **Send Customer Message (Spanish)**
   - Customer: `Hola, necesito ayuda`
   - Agent sees: `Olá, preciso de ajuda` (with translation panel)

3. **Reply as Agent (Portuguese)**
   - Agent types: `Como posso ajudá-lo?`
   - Agent clicks Send
   - Customer receives: `¿Cómo puedo ayudarte?` (auto-translated)

### Test Messages

#### Customer → Agent (Spanish to Portuguese)
```
ES: Hola, ¿cómo estás?
PT: Olá, como você está?

ES: Necesito ayuda con mi pedido
PT: Preciso de ajuda com meu pedido

ES: ¿Cuándo llegará mi paquete?
PT: Quando meu pacote chegará?

ES: Gracias por tu ayuda
PT: Obrigado pela sua ajuda
```

#### Agent → Customer (Portuguese to Spanish)
```
PT: Como posso ajudá-lo?
ES: ¿Cómo puedo ayudarte?

PT: Vou verificar isso para você
ES: Voy a verificar eso para ti

PT: Seu pedido chegará amanhã
ES: Tu pedido llegará mañana

PT: De nada, estamos aqui para ajudar
ES: De nada, estamos aquí para ayudar
```

## 🐛 Debugging

### Check Console Logs

Open browser console (F12) to see:

```javascript
// Plugin initialization
[IxnTranslationNewPlugin] Starting initialization...
[IxnTranslationNewPlugin] Initialized! Bidirectional translation enabled:
  - Customer (ES) → Agent sees (PT)
  - Agent (PT) → Customer automatically sends (ES)

// Message events
[Translation Plugin] Message received: { body: "Hola", isFromMe: false }
[TranslationPanel] Message: { body: "Hola", isFromMe: false }
[TranslationPanel] Translation: { translatedText: "Olá", direction: "ES → PT" }

// Send events
[Translation Plugin] Agent sending message: "Como posso ajudá-lo?"
[Translation Plugin] Auto-translated to Spanish: "¿Cómo puedo ayudarte?"
```

### Common Issues

#### No Translation Showing
- ✅ **Check console**: Look for `[Translation Plugin]` logs
- ✅ **Check message.isFromMe**: Should be `false` for customer, `true` for agent
- ✅ **Check API**: MyMemory API might be rate limited

#### Translation Not Auto-Sending
- ✅ **Check beforeSendMessage hook**: Should fire when agent clicks Send
- ✅ **Check console**: Should see "Auto-translated to Spanish"
- ✅ **Try manually**: Send a test message as agent

#### Wrong Language Direction
- ✅ **Customer messages**: Should translate ES → PT
- ✅ **Agent messages**: Should translate PT → ES
- ✅ **Check console**: Verify `isFromAgent` value

## 📊 Performance

- **Translation Time**: ~200-500ms per message
- **API Calls**: 2 calls per conversation turn (1 for customer, 1 for agent)
- **Daily Limit**: 10,000 words via MyMemory (free)
- **Auto-Translate Delay**: None (happens before send)

## 🔄 Message Flow Diagram

```
┌─────────────┐
│  Customer   │
│  (Spanish)  │
└──────┬──────┘
       │ "Hola, necesito ayuda"
       ↓
┌─────────────────────────────┐
│  Twilio Flex WhatsApp       │
│  Message Received           │
└──────┬──────────────────────┘
       │
       ↓
┌─────────────────────────────┐
│  Translation Plugin         │
│  Detects: Customer Message  │
│  Translates: ES → PT        │
└──────┬──────────────────────┘
       │ "Olá, preciso de ajuda"
       ↓
┌─────────────┐
│   Agent     │
│ (sees PT)   │
└──────┬──────┘
       │ Types: "Como posso ajudá-lo?"
       ↓
┌─────────────────────────────┐
│  Translation Plugin         │
│  beforeSendMessage hook     │
│  Translates: PT → ES        │
└──────┬──────────────────────┘
       │ "¿Cómo puedo ayudarte?"
       ↓
┌─────────────┐
│  Customer   │
│ (receives   │
│  Spanish)   │
└─────────────┘
```

## 🎯 Benefits

✅ **Seamless Communication**: Agent and customer each work in their native language
✅ **No Training Needed**: Agent doesn't need to learn Spanish
✅ **Automatic**: No buttons, no manual translation
✅ **Transparent**: Both parties see translations with originals
✅ **Quality**: MyMemory provides good ES ↔ PT translation

---

**The plugin now handles both directions automatically!** 🎉

Customer speaks Spanish → Agent sees Portuguese
Agent speaks Portuguese → Customer receives Spanish
