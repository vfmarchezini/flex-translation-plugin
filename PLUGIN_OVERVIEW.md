# IXN Translation Plugin - Overview

## 🎯 What It Does

Automatically translates **customer messages** from **Spanish to Portuguese-BR** in Twilio Flex, displaying the translation **on top** of the original message.

## ✨ Key Features

- ✅ **Fully Automatic** - No buttons to click, translation happens instantly
- ✅ **Customer Messages Only** - Agent messages are not translated
- ✅ **Spanish → Portuguese-BR** - Hardcoded for your use case (simpler & faster)
- ✅ **Translation First** - Translated text shown prominently on top
- ✅ **Original Below** - Original Spanish text shown below in smaller, italic text
- ✅ **Free API** - MyMemory Translation API (10,000 words/day)

## 📱 Visual Layout

```
┌─────────────────────────────────────────────┐
│ 🇧🇷 Português (BR)              [ES → PT]  │ ← Header with badge
├─────────────────────────────────────────────┤
│                                             │
│  Olá, preciso de ajuda com meu pedido      │ ← TRANSLATED (prominent)
│                                             │
├─────────────────────────────────────────────┤
│  Original: Hola, necesito ayuda con mi     │ ← Original (subtle)
│  pedido                                     │
└─────────────────────────────────────────────┘
```

### Color Scheme
- **Container**: Light blue background (#f0f7ff)
- **Border**: Blue left border for visibility (#1976d2)
- **Translated Text**: White background, blue text, bold
- **Original Text**: Transparent background, gray text, italic

## 🔧 How It Works

### 1. Message Detection
When a customer message arrives in Flex:
```javascript
// Only translates customer messages (isFromMe === false)
const isCustomerMessage = props.message.isFromMe === false;
```

### 2. Automatic Translation
```javascript
// Always translates Spanish → Portuguese-BR
const result = await TranslationService.translateSpanishToPortuguese(text);
```

### 3. Display Translation
- Translation panel appears **automatically**
- No user interaction needed
- Portuguese translation shown **first**
- Spanish original shown **below**

## 📂 File Structure

```
plugin-ixn-translation-new/
├── src/
│   ├── services/
│   │   └── TranslationService.js          # Translation API logic
│   ├── components/
│   │   └── TranslationPanel.jsx           # UI component (automatic)
│   └── IxnTranslationNewPlugin.js         # Plugin initialization
└── package.json
```

## 🚀 Usage

### Start Development Server
```bash
cd /Users/vmarchezini/plugin-ixn-translation-new
twilio flex:plugins:start
```

### Build for Production
```bash
twilio flex:plugins:build
```

### Deploy to Twilio
```bash
twilio flex:plugins:deploy --changelog "Initial Spanish to Portuguese translation"
```

## 🧪 Testing

### Test Messages (Spanish → Portuguese)

| Spanish (Customer) | Portuguese (Agent Sees) |
|-------------------|-------------------------|
| Hola | Olá |
| Necesito ayuda | Preciso de ajuda |
| ¿Cuándo llegará mi pedido? | Quando meu pedido chegará? |
| Gracias por su ayuda | Obrigado pela ajuda |
| Buenos días | Bom dia |
| ¿Dónde está mi paquete? | Onde está meu pacote? |

### What Agents See

**Before (without plugin):**
```
Customer: Hola, necesito ayuda con mi pedido
```

**After (with plugin):**
```
┌─────────────────────────────────────────────┐
│ 🇧🇷 Português (BR)              [ES → PT]  │
├─────────────────────────────────────────────┤
│  Olá, preciso de ajuda com meu pedido      │
├─────────────────────────────────────────────┤
│  Original: Hola, necesito ayuda con mi     │
│  pedido                                     │
└─────────────────────────────────────────────┘
```

## 🎨 Customization

### Change Target Language
Edit `TranslationPanel.jsx`:
```javascript
// Change from Portuguese to another language
const result = await TranslationService.translate(text, 'en', 'es'); // Spanish → English
```

### Change Source Language
Edit `TranslationService.js`:
```javascript
static async translateSpanishToPortuguese(text) {
  return this.translate(text, 'pt', 'fr'); // French → Portuguese
}
```

### Modify Visual Style
Edit `TranslationPanel.jsx` styles:
```javascript
container: {
  backgroundColor: '#f0f7ff',  // Change background color
  borderLeft: '4px solid #1976d2',  // Change border color
}
```

## ⚙️ Configuration

### Translation Service
- **API**: MyMemory Translation (https://mymemory.translated.net)
- **Rate Limit**: 10,000 words/day (free tier)
- **Source Language**: Spanish (es)
- **Target Language**: Portuguese (pt)
- **No API Key Required**: Works immediately

### Message Filtering
```javascript
// Only show for customer messages
if: (props) => {
  const isCustomerMessage = props.message.isFromMe === false;
  return isCustomerMessage;
}
```

## 📊 Performance

- **Translation Time**: ~200-500ms per message
- **Cache**: Not implemented (each message translated independently)
- **API Calls**: 1 call per customer message
- **Daily Limit**: 10,000 words (plenty for demos and small deployments)

## 🔍 Debugging

### Console Logs
The plugin logs translation activity:
```javascript
console.log('[Translation Plugin] Customer message received:', text);
console.log('[Translation Plugin] Translated to Portuguese:', result);
console.log('[Translation Plugin] Quality score:', quality);
```

### Check Translation Quality
Quality scores in console:
- **0.9 - 1.0** = Excellent (human translation)
- **0.7 - 0.8** = Good
- **0.5 - 0.6** = Acceptable machine translation
- **< 0.5** = Low confidence

## 🐛 Troubleshooting

### Translation Not Showing
1. Check if message is from customer (not agent)
2. Check browser console for errors
3. Verify network connection to MyMemory API
4. Check if API rate limit reached (10K words/day)

### Wrong Translation
1. Spanish detection is automatic based on the text
2. Check console for detected language
3. Verify source language code is 'es'

### Styling Issues
1. Check Flex theme compatibility
2. Adjust colors in `TranslationPanel.jsx` styles
3. Test in different Flex views (classic vs. next-gen)

## 📚 API Reference

### TranslationService

#### `translateSpanishToPortuguese(text)`
Main method for your use case.

**Parameters:**
- `text` (string): Spanish text to translate

**Returns:**
```javascript
{
  translatedText: "Olá, preciso de ajuda",
  detectedLanguage: "es",
  quality: 0.88
}
```

**Example:**
```javascript
const result = await TranslationService.translateSpanishToPortuguese(
  "Hola, necesito ayuda"
);
console.log(result.translatedText); // "Olá, preciso de ajuda"
```

## 🎯 Production Considerations

### For Production Use:
1. **Upgrade API** - Consider paid translation service for higher quality
2. **Add Caching** - Cache translations to reduce API calls
3. **Error Handling** - Show friendly error messages to agents
4. **Language Detection** - Use proper detection library (e.g., franc, languagedetect)
5. **Rate Limiting** - Implement client-side rate limiting
6. **Monitoring** - Track translation success rate and quality

### Recommended Upgrades:
- **Google Cloud Translation**: 500K chars/month free, excellent quality
- **DeepL API**: Best quality for Spanish/Portuguese
- **Azure Translator**: 2M chars/month free tier

## 🔗 Resources

- **MyMemory API**: https://mymemory.translated.net/doc/spec.php
- **Twilio Flex Plugins**: https://www.twilio.com/docs/flex/developer/plugins
- **Flex Plugin API**: https://www.twilio.com/docs/flex/developer/plugins/api

---

**Ready to use!** Start the plugin and test with Spanish customer messages. 🚀
