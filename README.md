# Twilio Flex Translation Plugin - Spanish ↔ Portuguese

A Twilio Flex plugin that provides **automatic bidirectional translation** between Spanish and Portuguese-BR for customer service conversations via WhatsApp.

![Version](https://img.shields.io/badge/version-0.0.1-blue)
![Twilio Flex](https://img.shields.io/badge/Twilio%20Flex-Plugin-red)
![Translation](https://img.shields.io/badge/Translation-ES%20%E2%86%94%20PT-green)

## 🎯 Features

- ✅ **Automatic Customer Translation** - Spanish customer messages automatically translated to Portuguese for agents
- ✅ **Automatic Agent Translation** - Portuguese agent replies automatically translated to Spanish before sending
- ✅ **Visual Distinction** - Color-coded panels (Blue for customer, Green for agent)
- ✅ **Original Text Preserved** - Always shows what was originally written
- ✅ **Free Translation API** - Uses MyMemory Translation API (10,000 words/day free)
- ✅ **No Manual Steps** - Everything happens automatically
- ✅ **WhatsApp Integration** - Works seamlessly with Twilio WhatsApp

## 📱 How It Works

### Customer Message Flow
```
Customer (WhatsApp):  "Hola, necesito ayuda"
                              ↓
Agent sees:           "Olá, preciso de ajuda" (Portuguese)
```

### Agent Message Flow  
```
Agent types:          "Como posso ajudá-lo?" (Portuguese)
                              ↓
Customer receives:    "¿Cómo puedo ayudarte?" (Spanish)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Twilio Account with Flex
- Twilio CLI

### Installation

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/flex-translation-plugin.git
cd flex-translation-plugin

# Install dependencies
npm install

# Start development
twilio flex:plugins:start
```

## 📦 Deployment

```bash
# Build
twilio flex:plugins:build

# Deploy
twilio flex:plugins:deploy --changelog "Initial deployment"

# Release
twilio flex:plugins:release --plugin plugin-ixn-translation-new@0.0.1 --name "Translation Plugin"
```

## 🏗️ Architecture

- **TranslationService** - MyMemory API integration
- **TranslationPanel** - React component with color-coded UI
- **Plugin** - beforeSendMessage hook for auto-translation
- **Cache** - In-memory cache for original messages

## 🔑 API

- **Service**: MyMemory Translation API
- **Free tier**: 10,000 words/day
- **No API key required**

## 📚 Documentation

- [HOW_IT_WORKS.md](HOW_IT_WORKS.md) - Technical details
- [VISUAL_DESIGN.md](VISUAL_DESIGN.md) - UI documentation
- [BIDIRECTIONAL_TRANSLATION.md](BIDIRECTIONAL_TRANSLATION.md) - Translation strategy

## 📝 License

MIT

---

**Made with ❤️ for multilingual customer service**
