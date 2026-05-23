# 🛡️ QRShield — QR Code Phishing Detector

> Real-time phishing detection for QR codes, powered by rule-based analysis + Google Gemini AI.

![QRShield](https://img.shields.io/badge/QRShield-v1.1.1-ff6b2b?style=for-the-badge)
![Gemini](https://img.shields.io/badge/Gemini-2.0--flash-4285F4?style=for-the-badge&logo=google)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 🌐 Live Demo

**[qrshield.netlify.app](https://qr-shield.netlify.app)** ← Web App
**[Download Extension](https://github.com/TalhaChougle/qr-shield-extension)** ← Chrome/Brave Extension

---

## 📖 What is QRShield?

QR codes hide their URLs until you scan them — making them a perfect vector for phishing attacks. QRShield detects malicious QR codes **before** you visit the link using:

- **14 rule-based threat checks** — brand spoofing, IP hosts, suspicious TLDs, homoglyph attacks, open redirects, and more
- **Google Gemini AI analysis** — deep contextual threat intelligence
- **Risk scoring** — 0–100 score with SAFE / CAUTION / SUSPICIOUS / DANGER verdict

---

## ✨ Features

| Feature | Web App | Extension |
|---------|---------|-----------|
| Upload QR image | ✅ | ✅ |
| Live camera scan | ✅ | ❌ |
| Manual URL check | ✅ | ✅ |
| Right-click scan on page | ❌ | ✅ |
| Gemini AI analysis | ✅ | ✅ |
| Scan history | ✅ | ✅ |
| n8n-style workflow view | ❌ | ✅ |
| Try use cases | ✅ | ❌ |

---

## 🚀 Web App — Deploy on Netlify

### Prerequisites
- [Node.js](https://nodejs.org) installed
- [Git](https://git-scm.com) installed
- [Netlify account](https://netlify.com) (free)
- [Gemini API key](https://aistudio.google.com/app/apikey) (free)

### Step 1 — Clone & Setup

```bash
git clone https://github.com/YOUR_USERNAME/qr-shield.git
cd qr-shield
```

### Step 2 — Push to GitHub

```bash
git init
git add .
git commit -m "init: QRShield web app"
git remote add origin https://github.com/YOUR_USERNAME/qr-shield.git
git branch -M main
git push -u origin main
```

### Step 3 — Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
2. Connect GitHub → select `qr-shield` repo
3. Build settings:
   - **Build command:** *(leave blank)*
   - **Publish directory:** *(leave blank)*
4. Click **Deploy site**

### Step 4 — Add API Key (Required for AI)

1. In Netlify → **Site settings** → **Environment variables**
2. Click **Add variable**
3. Key: `GEMINI_API_KEY`
4. Value: `your_gemini_api_key_here`
5. Click **Save** → **Trigger redeploy**

> 🔒 Your API key is never exposed to users — it lives only on Netlify's server.

---

## 🧩 Chrome Extension — Installation

### Install from Source (Developer Mode)

1. **Download** the `qr-shield-extension` folder from this repo

2. Open **Chrome** or **Brave** browser

3. Go to:
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`

4. Enable **Developer Mode** (toggle in top-right corner)

5. Click **Load unpacked**

6. Select the `qr-shield-extension` folder

7. Done — the 🛡️ QRShield icon appears in your toolbar

### How to Use the Extension

| Action | How |
|--------|-----|
| Scan a QR image from your device | Click extension icon → **Scan tab** → upload image |
| Scan any QR on a webpage | Right-click the QR image → **"🛡️ Scan with QRShield"** |
| Check a suspicious URL | Click extension icon → **URL tab** → paste URL |
| View past scans | Click extension icon → **History tab** |
| View detection pipeline | Click extension icon → **Flow tab** |

---

## 🔍 How Detection Works

```
QR Code / URL
      ↓
  jsQR Decoder (extract hidden URL)
      ↓
  Rule Engine (14 checks, score 0–100)
      ↓
  Gemini AI (deep threat analysis)
      ↓
  Verdict: SAFE / CAUTION / SUSPICIOUS / DANGER
```

### 14 Threat Checks

| Check | Severity |
|-------|----------|
| No HTTPS (HTTP only) | High |
| IP address as hostname | High |
| Brand impersonation (PayPal, Apple…) | Critical |
| Suspicious TLD (.tk, .ml, .xyz…) | Medium |
| URL shortener (bit.ly, tinyurl…) | Medium |
| Homoglyph / number substitution | Medium |
| Excessive subdomains | Medium |
| Suspicious path keywords | Medium |
| Open redirect parameter | High |
| Non-standard port | Medium |
| Punycode / IDN homograph | High |
| Obfuscated long URL | Low |

---

## 🗂️ Project Structure

```
qr-shield/                    ← Web App
├── index.html                ← Full responsive frontend
├── netlify.toml              ← Netlify config
└── netlify/
    └── functions/
        └── gemini.js         ← Secure Gemini API proxy

qr-shield-extension/          ← Chrome Extension
├── manifest.json             ← Extension config (v3)
├── background.js             ← Service worker + context menu
├── content.js                ← Page script
├── popup.html                ← Extension popup UI
├── popup.js                  ← Popup logic
├── result.html               ← Scan result page
├── result.js                 ← Result page logic
├── jsqr.min.js               ← QR decoder (bundled locally)
└── icons/                    ← Extension icons
```

---

## 🛠️ Tech Stack

- **Frontend:** Vanilla HTML/CSS/JS — no framework
- **QR Decoding:** [jsQR](https://github.com/cozmo/jsQR)
- **AI:** Google Gemini 2.0 Flash
- **Deployment:** Netlify (web app) + Chrome Web Store ready (extension)
- **API Security:** Netlify Functions proxy (key never exposed in browser)

---

## 🧪 Test URLs

```
# DANGER
http://paypa1-secure.tk/login?verify=account
http://amaz0n-prize-claim.xyz/winner?redirect=http://steal.cc
http://192.168.1.1/banking/secure-login

# SUSPICIOUS
https://bit.ly/3xK9mPq
https://login.banking.secure-verify.online/account

# SAFE
https://google.com
https://github.com
```

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 👨‍💻 Author

Built by **Danish** · Powered by Google Gemini AI
