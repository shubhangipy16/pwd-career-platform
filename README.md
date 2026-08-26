# CareerOS — PwD-First AI Career & Employment Platform 🚀✨

> **"Talent Has No Disability. Opportunity Should Have No Barrier."**

**CareerOS** is a premium, production-quality, PwD-First AI-powered career and employment ecosystem designed for Persons with Disabilities (PwD) while supporting all candidates on a single unified platform. 

It provides disability accessibility intelligence, automated workplace accommodation matching, an AI career copilot (**ARIA**), SME inclusion frameworks, and Tier 2/3 city regional hiring pipeline integration (**Jamshedpur, Ranchi, Dhanbad**).

---

## 🌟 Key Highlights & Product Features

- 🎨 **Visual Aesthetics**: Deep obsidian near-black background (`#080808`), muted gold/amber accents (`#D6A33A`), circular SVG progress indicators, compact fintech/SaaS dashboard KPI cards, and thin metallic borders.
- ♿ **PwD-First, Not PwD-Only**: 70-80% product storytelling & dashboard intelligence focused on solving PwD candidate journeys; remaining experience supports non-PwD candidates on the same career operating system.
- 🎯 **82% Circular Career Readiness Score**: Real-time candidate readiness meter with dynamic 7-step career roadmap tracking.
- 🤖 **Meet ARIA — AI Career Intelligence**: Specialized AI mentor analyzing skills, detecting gaps, providing accessibility recommendations, simulating interviews, and offering audio speech synthesis (`Web Speech API`).
- 💼 **Accessible Job Marketplace**: Verified job postings with **Career Match %** and **Accessibility Match %** tags, screen reader compatibility flags, and Tier 2/3 location filtering.
- 🏢 **Employer Inclusion Portal**: 5-Step SME Inclusion Framework (*Audit, Inclusive Job Design, AI Matching, Accommodation, Retention*) and ROI Business Case analytics.
- ♿ **WCAG 2.1 AA Built-In Accessibility Suite**: Floating UI toolbar for font magnification (Standard / Large 120% / XL 140%), High Contrast mode, Voice Reader Simulator, and Keyboard Focus rings.

---

## 🛠 Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Vanilla CSS Design System with CSS Custom Tokens & Glassmorphism
- **Icons**: Lucide React
- **Speech Synthesis**: Web Speech API (`SpeechSynthesisUtterance`)
- **Accessibility**: WCAG 2.1 AA Compliant, Screen Reader ARIA landmarks, `focus-visible` styling

---

## 🚀 Quick Start & Local Setup

### 1. Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/pwd-career-platform.git

# Navigate to project directory
cd pwd-career-platform

# Install dependencies
npm install

# Launch development server
npm run dev
```

The application will be live at `http://127.0.0.1:3000/`.

### 3. Production Build
```bash
npm run build
```

---

## 🌐 Deploying to GitHub & Public Hosting

### Option 1: Deploying to Vercel (Recommended — Free & Instant Public Link)
```bash
npx vercel
```

### Option 2: Deploying to Netlify
```bash
npx netlify-cli deploy --prod
```

### Option 3: Deploying to GitHub Pages
```bash
npm install -D gh-pages
```
Add to `package.json` scripts:
```json
"homepage": "https://YOUR_USERNAME.github.io/pwd-career-platform",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
Then run:
```bash
npm run deploy
```

---

## 📊 Pilot Geography & Target Metrics (Jamshedpur + Ranchi + Dhanbad)

| Target Metric | Benchmark Target |
| :--- | :--- |
| **Total Candidates** | 5,000+ |
| **PwD Candidates Onboarded** | 3,000+ |
| **Candidates Trained** | 1,500+ |
| **Accessible Job Matches** | 750+ |
| **Placements Achieved** | 400+ |
| **Employer Partners** | 300+ |
| **Six-Month Retention Target** | 80%+ |

---

## 📄 License & Standards

Built for **Smart India Hackathon** & Inclusive Hiring Initiatives. Compliant with Rights of Persons with Disabilities (RPwD) Act 2016 and WCAG 2.1 AA accessibility standards.
