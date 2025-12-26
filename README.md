# FoodLens - AI-Native Food Ingredient Co-Pilot

> *"Understand what you're eating, without the PhD"*

## 🎯 Overview

FoodLens is an AI-native consumer health experience that reimagines how people understand food ingredients. Instead of dumping data, it acts as an intelligent co-pilot that reasons about ingredients on your behalf.

### The Problem

Food labels are designed for regulatory compliance, not human understanding. Consumers face:
- Long, cryptic ingredient lists
- Unfamiliar chemical names  
- Conflicting health guidance
- Decision paralysis at the moment of choice

### Our Solution

An AI-native experience that:
- **Infers intent** - No forms, filters, or configuration needed
- **Reasons on your behalf** - Explains what matters and why
- **Communicates uncertainty** - Honest about what's known vs. debated
- **Reduces cognitive load** - Quick insights at decision time

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your OpenAI API key to .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎨 Key Features

### 1. Intent-First Interaction
Drop an image, paste ingredients, or just describe what you're looking at. No menus, no filters - just tell us what you have.

### 2. Reasoning-Driven Output
Instead of listing ingredients, FoodLens explains:
- **Why it matters** to you specifically
- **Tradeoffs** you might consider
- **Uncertainty** where science is unclear

### 3. Personalized Context (Optional)
Mention dietary preferences, allergies, or health goals once - the system remembers and adapts.

### 4. Confidence Indicators
Every insight comes with honest uncertainty communication:
- 🟢 Well-established science
- 🟡 Emerging research / some debate
- 🟠 Limited data / context-dependent

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interface                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │ Image Input │  │ Text Input  │  │ Conversational UI   │ │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
└─────────┼────────────────┼────────────────────┼─────────────┘
          │                │                    │
          ▼                ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│                   Intent Inference Layer                    │
│  • Extracts ingredients from any input format              │
│  • Infers user's likely concerns & context                 │
│  • Routes to appropriate reasoning modules                 │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI Reasoning Engine                      │
│  ┌────────────────┐  ┌────────────────┐  ┌───────────────┐ │
│  │ Ingredient     │  │ Health Context │  │ Uncertainty   │ │
│  │ Analysis       │  │ Reasoning      │  │ Assessment    │ │
│  └────────────────┘  └────────────────┘  └───────────────┘ │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  Response Generation                        │
│  • Human-readable insights                                 │
│  • Confidence levels                                       │
│  • Actionable recommendations                              │
└─────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
foodlens/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Main interface
│   │   ├── layout.tsx         # Root layout
│   │   └── api/               # API routes
│   │       └── analyze/       # Ingredient analysis endpoint
│   ├── components/            # React components
│   │   ├── ui/               # Base UI components
│   │   ├── FoodLens.tsx      # Main app component
│   │   ├── InputArea.tsx     # Multi-modal input
│   │   ├── InsightCard.tsx   # Reasoning display
│   │   └── ThinkingState.tsx # AI thinking animation
│   ├── lib/                   # Utilities & logic
│   │   ├── ai/               # AI integration
│   │   ├── ingredients/      # Ingredient knowledge
│   │   └── prompts/          # System prompts
│   └── types/                # TypeScript types
├── public/                    # Static assets
└── docs/                     # Documentation
```

## 🧠 AI-Native Design Principles

### 1. **No Configuration Burden**
Users shouldn't have to set up profiles, select filters, or configure preferences upfront. The system infers context from natural interaction.

### 2. **Explain, Don't List**
Raw data dumps are anti-patterns. Every piece of information should come with context: *why does this matter?*

### 3. **Honest Uncertainty**
Health science is complex and evolving. The system explicitly communicates confidence levels and acknowledges where expert opinions differ.

### 4. **Progressive Depth**
Quick summary first, details on demand. Respect the user's time while allowing deep dives.

### 5. **Conversational, Not Transactional**
Users can ask follow-up questions, explore tangents, and have a dialogue - not just make queries.

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **AI**: OpenAI GPT-4 / GPT-4 Vision
- **Icons**: Lucide React

## 📊 Judging Criteria Alignment

| Criteria | How FoodLens Addresses It |
|----------|---------------------------|
| **AI-Native Experience (50%)** | Intent inference, no forms/filters, conversational UI, cognitive load reduction |
| **Reasoning & Explainability (30%)** | Every insight is explained, uncertainty is explicit, sources referenced |
| **Technical Execution (20%)** | Clean architecture, appropriate model usage, stable prototype |

## 🎬 Demo Flow

1. **User arrives** → Sees a simple, inviting interface
2. **Shares ingredients** → Photo, paste, or type
3. **AI thinks visibly** → Shows reasoning process
4. **Receives insight** → Clear, actionable, honest
5. **Asks follow-up** → Natural conversation continues

## 📝 Environment Variables

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_api_key_here
```

## 🤝 Contributing

This project was created for the Code To Innovate Hackathon. 

## 📄 License

MIT

---

Built with 💚 for healthier decisions
