# 🛡️ CUSTOS AI — Elder Care Platform

> **Intelligent, privacy-first AI monitoring built explicitly for India's elderly care ecosystem.**

---

## 📌 Overview

**CUSTOS AI** is a premium, AI-powered elder care platform designed for nursing homes, old-age homes, and individual families across India. It provides real-time fall detection, voice companionship, medication tracking, and a family command dashboard — all in a single, simple interface.

The website is a **dark-neon, premium landing page** built with React + TypeScript + Framer Motion, targeting facility managers and families of elderly individuals.

---

## 🎯 Target Audience

| Persona | Pain Point | CUSTOS Solution |
|---|---|---|
| **Subramanyam, 72** — Retired Engineer, living alone | Fear of falling at night with no one around | Instant fall detection alerts sent to family |
| **Venkateswarulu, 78** — Nursing Home Manager (60 residents) | Only 8 night staff for 60 residents | 24/7 AI monitoring, 85% fewer incidents |
| **Lakshmi, 68** — Widow, children abroad | Forgets medications, feels isolated | Telugu voice reminders + family dashboard |

---

## ✨ Features

### 🔍 Vision Intelligence
Next-gen sensors detect falls and unusual activity in real-time without compromising privacy. Alerts are sent instantly to caregivers.

### 🗣️ Voice Companion
Localized voice support in **Telugu, Hindi, and English** to reduce isolation and provide comfort to residents.

### 💊 Medication Engine
Automated verbal reminders ensure medications are taken on time. Adherence history is tracked and sent to family.

### 📊 Family Command Dashboard
An ultra-simple interface showing sleep patterns, activity history, and live emergency notifications for family members anywhere in the world.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Bundler** | Vite 7 |
| **Styling** | Tailwind CSS v4 |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Backend/DB** | Firebase Firestore + Firebase Storage |
| **Fonts** | Inter (sans-serif), Playfair Display (serif) |
| **Package Manager** | pnpm |

---

## 📁 Project Structure

```
custos-ai-elder-care/
├── client/
│   ├── src/
│   │   ├── App.tsx              # Main landing page (all sections)
│   │   ├── index.css            # Global styles + Tailwind config
│   │   ├── main.tsx             # React entry point
│   │   ├── lib/
│   │   │   └── firebase.ts      # Firebase init (Firestore + Storage)
│   │   └── pages/
│   │       └── Home.tsx         # (alternate page, if used)
│   └── index.html               # HTML entry point
├── server/                      # Express backend (if applicable)
├── shared/                      # Shared types/utilities
├── package.json                 # Dependencies & scripts
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript config
└── README.md                    # This file
```

---

## 🖥️ Page Sections

| # | Section | Description |
|---|---|---|
| 1 | **Navbar** | Floating pill-style glass nav with smooth scroll + mobile drawer |
| 2 | **Hero** | Left text + Right 3D eldercare image with floating AI badges |
| 3 | **Problem** | India's elder care crisis with statistics (153M elderly, 1 in 4 alone) |
| 4 | **Solution** | Meet CUSTOS AI — features overview with illustrations |
| 5 | **Features** | Four Pillars: Vision, Voice, Medication, Family Dashboard |
| 6 | **Stories** | Real personas with testimonials (Subramanyam, Venkateswarulu, Lakshmi) |
| 7 | **Facility** | Facility management dashboard illustration |
| 8 | **Contact** | Founding Partner Program form → instant WhatsApp submission |
| 9 | **Footer** | Links, contact info, social |

---

## 📋 Founding Partner Form

The contact form collects:

- **Name, Email, Phone**
- **City, State**
- **Facility Name**
- **Facility Size** — Small (1–50) / Medium (51–200) / Large (200+)
- **User Type** — Individual / Care Home / Old Age Home
- **Priority** — 🔥 Urgent / ⚡ Moderate / 🧊 Low
- **Pain Points** *(checkboxes)*:
  - Night staffing crisis
  - Family anxiety
  - No real-time alerts
  - High false alarms
  - Compliance issues
- **Additional Notes**

On submit, all details are formatted into a **WhatsApp message** and opened directly via `wa.me/917416636417` — no server round-trip, instant delivery.

---

## 🎨 Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `primary` | `#00D2FF` | Cyan accent, CTAs, focus rings |
| `background` | `#050510` | Deep navy page background |
| `surface` | `#0a0f1d` | Cards and form containers |
| `text-primary` | `#ffffff` | Headings |
| `text-secondary` | `#a0aab5` | Body text, labels |
| `text-muted` | `#6e7681` | Placeholders, captions |
| `danger` | `#ff4e4e` | Alert badges |

### Typography

| Role | Font | Weight |
|---|---|---|
| Headings | Playfair Display (serif) | 700 (Bold) |
| Body / UI | Inter (sans-serif) | 400–600 |

### Component Patterns
- **Inputs**: `bg-[#050510]/50`, rounded-xl, cyan focus ring
- **Buttons (primary)**: Rounded-full, cyan border + background glow
- **Cards**: `bg-[#0a0f1d]`, `border border-white/10`, rounded-3xl
- **Animations**: `whileInView` fade-up with `once: true` viewport triggers

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Install & Run

```bash
# Install dependencies
pnpm install

# Start development server
npm run dev
```

The app runs at `http://localhost:5173` (or the port shown in terminal).

### Build for Production

```bash
npm run build
```

---

## 🔥 Firebase Configuration

Firebase is configured in `client/src/lib/firebase.ts`:

```ts
const firebaseConfig = {
  apiKey: "...",
  authDomain: "custos-eldercare.firebaseapp.com",
  projectId: "custos-eldercare",
  storageBucket: "custos-eldercare.firebasestorage.app",
  messagingSenderId: "...",
  appId: "...",
};
```

**Services used:**
- `Firestore` — Lead/form data storage (`leads` collection)
- `Storage` — Voice note uploads (`voiceNotes/` bucket)

---

## 📞 Contact

| Method | Detail |
|---|---|
| **WhatsApp** | [+91 7416636417](https://wa.me/917416636417) |
| **Email** | p.varunthej@gmail.com |

---

## 📄 License

MIT © 2026 CUSTOS AI. All rights reserved.
