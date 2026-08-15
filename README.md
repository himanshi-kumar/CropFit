# 🌱 CropFit — AI-Powered Personalised Biological Product Advisor

> **HACK CORE 2026 · Farm2Future · PS-03**
> In partnership with [annam.ai](https://annam.ai) and **Syngenta Biologicals**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Languages](https://img.shields.io/badge/Languages-5-orange)](#-multilingual-support)

---

## 💡 One-Line Pitch

**CropFit** is a voice-first, multilingual AI agronomy assistant that understands a farmer's field context and uses Syngenta's biological efficacy intelligence to recommend the right biological product, explain why, guide the farmer, and continuously learn from real-world outcomes.

---

## 🧑‍🌾 The Problem

| Challenge | Impact |
|-----------|--------|
| Syngenta's catalog has **40+ biological products**, but farmers pick by habit — not by crop, soil, stage, or weather fit | Suboptimal product usage and lower yields |
| Existing advisory apps assume **English + typing** | Excludes most smallholder farmers |
| No **explainability** — no confidence score, no plain-language reasoning | Low farmer trust in recommendations |
| No **feedback loop** — outcomes are never captured | Recommendations never improve over time |

---

## 🏗️ Architecture — Five Layers

```
VOICE  →  UNDERSTAND  →  MATCH  →  EXPLAIN  →  LEARN
  │           │             │          │           │
  ▼           ▼             ▼          ▼           ▼
Farmer      Gemini      Knowledge   Confidence   Outcome
speaks      extracts    base match  score +      feedback
naturally   context     + ranking   reasoning    loop
```

1. **VOICE** — Farmer speaks one sentence (or types, or attaches a crop photo) in their language
2. **UNDERSTAND** — Gemini extracts crop, symptom, location/stage — flags missing info
3. **MATCH** — 1–2 short follow-up questions (never a full form), then ranked product match
4. **EXPLAIN** — Confidence score, plain-language reasoning, exact dosage — read aloud via TTS
5. **LEARN** — Follow-up feedback ("Did this work?") feeds outcomes back to improve future recommendations

---

## ✨ Key Features

- 🎙️ **Voice-first, multilingual intake** — natural speech, including code-mixed
- 🌐 **Hindi by default** — regional language auto-suggested from location
- 💬 **Conversational cross-questioning** — only asks for missing fields, never a static form
- 📊 **Explainable, confidence-scored output** — score + reason + dosage, every time
- ⛈️ **Proactive weather warnings** — pushed ahead of time (rain, frost, heatwave)
- 🚁 **Built-in service booking** — Drone / IoT / human agronomist, one tap
- 📈 **Syngenta internal dashboard** — regional demand, product mix, confidence analytics
- 🛡️ **Confidence safety gate** — high → show; medium → ask more; low → escalate to human

---

## 🌍 Multilingual Support

| Language | Script | Status |
|----------|--------|--------|
| हिन्दी (Hindi) | Devanagari | ✅ Default |
| ਪੰਜਾਬੀ (Punjabi) | Gurmukhi | ✅ Supported |
| मराठी (Marathi) | Devanagari | ✅ Supported |
| தமிழ் (Tamil) | Tamil | ✅ Supported |
| తెలుగు (Telugu) | Telugu | ✅ Supported |

---

## 📱 Prototype Screens

### Screen Flow

```
┌─────────────┐     ┌──────────────┐     ┌───────────────────┐     ┌──────────┐
│  Landing    │────▶│  Chat        │────▶│  Recommendation   │────▶│  Toast   │
│  (Hindi)    │     │  (Mock conv) │     │  (Stress Buster)  │     │  ✅ Done │
└──────┬──────┘     └──────────────┘     └───────────────────┘     └──────────┘
       │
       ▼
┌─────────────┐
│  Dashboard  │
│  (Internal) │
└─────────────┘
```

| # | Screen | Description |
|---|--------|-------------|
| 1 | **Landing Page** | Hindi greeting, animated mic button, location chip, weather alert, language selector |
| 2 | **Chat Screen** | Mock conversation with typing indicators, auto-advancing messages |
| 3 | **Recommendation Card** | Product + 92% confidence badge + reasoning + dosage + service booking |
| 4 | **Weather Alert** | Proactive dismissible banner (rain/frost variants) |
| 5 | **Syngenta Dashboard** | Dark-theme internal analytics — stats, bar charts, activity feed |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/CropFit_prototyp.git
cd CropFit_prototyp

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173/** in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📂 Project Structure

```
CropFit_prototyp/
├── index.html                    # Entry HTML — Hindi lang, emoji favicon, SEO meta
├── public/
│   ├── farm-hero.png             # Watercolor agricultural field illustration
│   └── stress-buster.png         # Product bottle illustration
├── src/
│   ├── main.jsx                  # React entry point
│   ├── App.jsx                   # Root — state-based screen switching
│   ├── index.css                 # Full design system (tokens, animations, 5 screens)
│   ├── components/
│   │   ├── LandingPage.jsx       # Screen 1 — Hero, mic button, language sheet
│   │   ├── ChatScreen.jsx        # Screen 2 — Scripted conversation + typing
│   │   ├── RecommendationCard.jsx# Screen 3 — Product result + services
│   │   ├── WeatherAlert.jsx      # Screen 4 — Dismissible alert banner
│   │   ├── Dashboard.jsx         # Screen 5 — Internal dark-theme analytics
│   │   └── Toast.jsx             # Reusable auto-dismiss notification
│   └── data/
│       └── mockData.js           # Translations (5 langs), chat scripts, dashboard stats
├── package.json
└── vite.config.js
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| **Primary Green** | `#2E7D32` |
| **Green Light** | `#4CAF50` |
| **Green Dark** | `#1B5E20` |
| **Background** | `#FAF9F6` (warm off-white) |
| **Alert Amber** | `#F9A825` |
| **Border Radius** | `14px` (cards), `50px` (pills) |
| **Font (Devanagari)** | Noto Sans Devanagari |
| **Font (Latin)** | Inter |
| **Min Tap Target** | 48px |
| **Min Font Size** | 16px body |

### Animations
- 🟢 Pulsing mic button ring
- 💬 Bouncing typing indicator dots
- 📊 Animated bar chart fills
- 🎯 Confidence bar fill animation
- ↕️ Slide-up language sheet, slide-down alerts
- 🔄 Screen fade-in transitions

---

## 🔬 V1 Scope

### Supported Crops
| Crop | Hindi |
|------|-------|
| Wheat | गेहूं |
| Rice | धान |
| Cotton | कपास |

### Agronomic Logic (Real formulas, mocked in prototype)

| Metric | Formula |
|--------|---------|
| **Diurnal Heat Stress** | TMAX vs. crop optimum/limit, scored 0–9 |
| **Night Heat Stress** | TMIN vs. crop-specific thresholds, scored 0–9 |
| **Frost Stress** | Triggered at TMIN ≤ 4°C, scored 0–9 |
| **Drought Index** | (Rainfall − Evaporation + Soil Moisture) / Temperature |
| **Yield Risk** | Weighted deviation of GDD, rainfall, pH & nitrogen |
| **Nutrient Use Efficiency** | Derived from yield, nutrient, rainfall & soil-moisture |

---

## 🛠️ Tech Stack (Full Vision)

| Layer | Technology |
|-------|-----------|
| **Frontend** | React (mobile-first), Vite |
| **Conversation/NLU** | Gemini (Vertex AI) |
| **Speech** | Google Cloud Speech-to-Text & Text-to-Speech |
| **Backend** | Cloud Run (FastAPI) |
| **Database** | Firestore + BigQuery |
| **Recommendation** | Rules engine (V1), ML-based (V2+) |
| **Dashboard** | Looker Studio / React |
| **Data Sources** | CE Hub APIs, meteoblue Dataset API |

> ⚠️ **Note:** This prototype is frontend-only with all mock data. The full tech stack above represents the production vision.

---

## 📊 Data Sources (Production Vision)

- **CE Hub** — AgronomicsDecisionRecommendation (SprayWindow, HydricStress, GDD, PlantingWindow, FrostDate, DroneFlight)
- **CE Hub** — Alerts (ForecastAlert, SevereWeatherAlert, FrostAlert, StressAlert)
- **CE Hub** — DiseaseRisk, SoilAnalysis, Forecast
- **meteoblue** — Dataset API (historical weather + soil properties)

---

## 👥 Target Users

| User | Role |
|------|------|
| 🧑‍🌾 **Farmers** | Primary — receive voice-first recommendations in their language |
| 🏪 **Retailers** | Secondary — access product matching for customer queries |
| 👷 **Field Agents** | Secondary — use during field visits for guided advisory |
| 📊 **Syngenta Team** | Internal — view regional demand & product analytics dashboard |

---

## 🗺️ Roadmap

- [x] **Round 1** — Frontend prototype with all 5 screens
- [ ] **Round 2** — Gemini API integration for real NLU
- [ ] **Round 2** — Google Cloud STT/TTS for voice
- [ ] **Round 2** — FastAPI backend with rules engine
- [ ] **Round 3** — CE Hub + meteoblue data integration
- [ ] **Round 3** — Feedback loop & outcome tracking
- [ ] **Post-Hack** — ML-based recommendation engine
- [ ] **Post-Hack** — Farmer onboarding & field trials

---

## 📜 License

This project was built for **HACK CORE 2026 · Farm2Future** hackathon.

---

## 🙏 Acknowledgments

- **Syngenta Biologicals** — Product catalog and agronomic domain expertise
- **annam.ai** — Partnership and problem statement
- **Google** — Gemini AI, Cloud Speech, Vertex AI platform
- **HACK CORE 2026** — For the opportunity to build solutions for Indian agriculture

---

<p align="center">
  <strong>🌱 CropFit</strong> — Because every farmer deserves a personalized agronomist in their pocket.
</p>
