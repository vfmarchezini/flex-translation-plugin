# 🎨 Visual Design - Translation Panels

## Color-Coded Translation Panels

The plugin now uses **different colors and alignment** to make it easy to distinguish between customer and agent messages.

---

## 📥 Customer Message (Blue, Left-Aligned)

**What it looks like:**

```
┌────────────────────────────────────────────┐
│ 🇧🇷 Customer → Agent          [ES → PT]   │  ← Blue header
├────────────────────────────────────────────┤
│                                            │
│  Olá, preciso de ajuda com meu pedido     │  ← TRANSLATION (prominent, bold)
│                                            │
├────────────────────────────────────────────┤
│  📥 Original: Hola, necesito ayuda con    │  ← Original (small, italic)
│  mi pedido                                 │
└────────────────────────────────────────────┘
     [Left-aligned - pushed left 40px]
```

**Color Scheme:**
- **Container**: Light blue (#e3f2fd)
- **Border**: Blue left border (#1976d2)
- **Translation**: Blue text (#1565c0), white background, **bold**
- **Original**: Gray text (#666), italic
- **Icon**: 🇧🇷

**Purpose**: Agent reads the Portuguese translation first (prominent)

---

## 📤 Agent Message (Green, Right-Aligned)

**What it looks like:**

```
                    ┌────────────────────────────────────┐
                    │ 🇪🇸 Agent → Customer    [PT → ES] │  ← Green header
                    ├────────────────────────────────────┤
                    │                                    │
                    │  Como posso ajudá-lo?             │  ← ORIGINAL (prominent, bold)
                    │                                    │
                    ├────────────────────────────────────┤
                    │  📤 Sent to customer: ¿Cómo puedo │  ← Translation (small, italic)
                    │  ayudarte?                         │
                    └────────────────────────────────────┘
                         [Right-aligned - pushed right 40px]
```

**Color Scheme:**
- **Container**: Light green (#f1f8e9)
- **Border**: Green right border (#689f38)
- **Original**: Green text (#2e7d32), white background, **bold**
- **Translation**: Gray text (#666), italic
- **Icon**: 🇪🇸

**Purpose**: Agent sees what they wrote first (their Portuguese text), with Spanish translation below

---

## 🎯 Key Differences

| Feature | Customer Message | Agent Message |
|---------|------------------|---------------|
| **Alignment** | Left (margin-right: 40px) | Right (margin-left: 40px) |
| **Color** | Blue theme | Green theme |
| **Border** | Left border (4px blue) | Right border (4px green) |
| **Top Text** | Translation (PT) | Original (PT) |
| **Bottom Text** | Original (ES) | Translation (ES) |
| **Icon** | 🇧🇷 | 🇪🇸 |
| **Header** | Customer → Agent | Agent → Customer |

---

## 💬 Full Conversation Example

```
CUSTOMER SIDE (Blue, Left):
┌────────────────────────────────────────────┐
│ 🇧🇷 Customer → Agent          [ES → PT]   │
├────────────────────────────────────────────┤
│  Olá, preciso de ajuda                     │  ← Agent reads this
├────────────────────────────────────────────┤
│  📥 Original: Hola, necesito ayuda         │
└────────────────────────────────────────────┘

                    AGENT SIDE (Green, Right):
                    ┌────────────────────────────────────┐
                    │ 🇪🇸 Agent → Customer    [PT → ES] │
                    ├────────────────────────────────────┤
                    │  Como posso ajudá-lo?             │  ← What agent typed
                    ├────────────────────────────────────┤
                    │  📤 Sent: ¿Cómo puedo ayudarte?   │
                    └────────────────────────────────────┘

CUSTOMER SIDE (Blue, Left):
┌────────────────────────────────────────────┐
│ 🇧🇷 Customer → Agent          [ES → PT]   │
├────────────────────────────────────────────┤
│  Obrigado pela ajuda                       │  ← Agent reads this
├────────────────────────────────────────────┤
│  📥 Original: Gracias por la ayuda         │
└────────────────────────────────────────────┘
```

---

## 🎨 Visual Hierarchy

### Customer Messages (Agent's POV)
1. **First**: Translation in Portuguese (what they need to read) - **BOLD & LARGE**
2. **Second**: Original in Spanish (for reference) - small & italic

### Agent Messages (Agent's POV)
1. **First**: Original in Portuguese (what they wrote) - **BOLD & LARGE**
2. **Second**: Translation in Spanish (what customer receives) - small & italic

---

## 🔍 At a Glance Recognition

**Blue + Left = Customer message** → Read the big text (Portuguese)
**Green + Right = Agent message** → See what you wrote (Portuguese)

---

## 📱 Responsive Design

- **Left margin (customer)**: 0px left, 40px right
- **Right margin (agent)**: 40px left, 0px right
- **Creates visual separation** matching Flex's native message layout

---

## 🌟 Benefits

✅ **Clear Visual Distinction**: Colors immediately show who sent the message
✅ **Alignment Matches Flow**: Mimics chat UI conventions (customer left, agent right)
✅ **Information Hierarchy**: Most important info (what to read/what you wrote) is bold and on top
✅ **Context Preservation**: Original always visible for reference
✅ **Intuitive Icons**: 🇧🇷 (Portuguese) for customer translations, 🇪🇸 (Spanish) for agent translations
✅ **Direction Indicators**: 📥 (incoming/received) and 📤 (outgoing/sent)

---

## 🎯 Agent Workflow

1. **Customer message arrives** (Blue panel, left)
   - Agent sees: **"Olá, preciso de ajuda"** ← Reads this
   - Reference: "Original: Hola, necesito ayuda"

2. **Agent types response** in Portuguese
   - Types: "Como posso ajudá-lo?"
   - Clicks Send

3. **Agent message appears** (Green panel, right)
   - Agent sees: **"Como posso ajudá-lo?"** ← What they wrote
   - Confirmation: "Sent to customer: ¿Cómo puedo ayudarte?"

4. **Agent knows**:
   - Blue panels = Customer speaking Spanish (read Portuguese translation)
   - Green panels = Their messages (see Portuguese original + Spanish sent)

---

This design makes it **impossible to confuse** customer vs agent messages! 🎉
