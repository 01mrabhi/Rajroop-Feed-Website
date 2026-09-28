# 🌾 Rajroop Livestock Feed - Official Corporate Web Portal

[![Website](https://img.shields.io/badge/Live_Site-rajroopfeed.com-brightgreen?style=flat&logo=google-chrome)](https://www.rajroopfeed.com/)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat&logo=html5)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Modern_Flex%2FGrid-1572B6?style=flat&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SEO](https://img.shields.io/badge/SEO-Schema.org_JSON--LD-purple?style=flat)](https://schema.org)
[![AOS](https://img.shields.io/badge/Animations-AOS_Library-orange?style=flat)](https://michalsnik.github.io/aos/)

> **A modern, responsive, high-conversion corporate website for Rajroop Livestock Feed — delivering 100% Aflatoxin-Free, scientifically formulated cattle nutrition trusted by dairy farmers across India since 2001.**

---

## 🌟 Overview & Key Features

Rajroop Livestock Feed is committed to empowering India's dairy farmers with safe, laboratory-tested, aflatoxin-free cattle nutrition designed to optimize herd health, boost milk yields, and accelerate calf growth.

### 🎯 Key Website Capabilities
- **🏆 Brand Authority & Legacy**: Hero section with trust badges, 20+ years of industry experience indicators, and farmer testimonials.
- **🛡️ 100% Aflatoxin-Free Guarantee**: Highlighted quality standards, scientific nutritional breakdown, and laboratory certification evidence.
- **🐄 Comprehensive Product Catalog**:
  - **Calf Starter Feed**: High-protein early nutrition for rapid rumen development and immunity.
  - **Heifer Feed**: Balanced growth nutrition for timely maturity and reproductive readiness.
  - **Milking Cow / High-Yield Feed**: Optimized energy and mineral balance for consistent milk yields and high SNF/fat percentages.
- **📲 Direct Communication Channels**:
  - **WhatsApp Instant Connect**: Floating responsive WhatsApp button (`+91 9416429782`) for swift dealer inquiries and farmer queries.
  - **Direct Call Dialing**: Click-to-call integration (`+91 9888739782`) across header, hero, and contact forms.
- **⚡ Performance & Smooth Motion**:
  - **AOS (Animate On Scroll)**: Subtle scroll-triggered entrance animations for cards, badges, and headers.
  - **Floating Particle Canvas**: Interactive ambient hero background.
- **🔍 Full SEO & Rich Snippets**: Integrated **Schema.org JSON-LD** organization metadata, Open Graph (OG) tags, and Twitter Cards for social sharing.
- **📱 Fully Responsive**: Seamless viewing experience across smartphones, tablets, laptops, and ultra-wide screens.

---

## 🛠️ Tech Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Markup** | Semantic HTML5 | Structured, accessible markup with landmark regions (`header`, `main`, `section`, `nav`, `footer`) |
| **Styling** | Vanilla CSS3 | Custom design system using CSS custom properties (variables), Flexbox, and CSS Grid |
| **Scripting** | Modern JavaScript (ES6+) | Mobile drawer toggle, interactive particles, smooth scroll, and form event handling |
| **Animations** | [AOS Library](https://michalsnik.github.io/aos/) | Lightweight on-scroll animations without heavy dependencies |
| **Icons** | [Font Awesome 6](https://fontawesome.com/) | Crisp SVG vector icons for contact links, badges, and bullet points |
| **Typography** | [Google Fonts (Inter)](https://fonts.google.com/specimen/Inter) | Clean, highly legible modern sans-serif typography |
| **Structured Data** | Schema.org JSON-LD | Organization & ContactPoint rich snippets for Google search indexing |

---

## 📁 Repository Structure

```text
Rajroop-Feed-Website/
├── css/
│   └── style.css               # Core styling, responsive media queries, CSS variables, & animations
├── js/
│   └── main.js                 # Mobile menu toggle, smooth anchor scrolling, particle engine
├── images/
│   ├── logo.svg                # Vector brand logo
│   └── GRAINS.webp             # High-resolution social share and hero banner imagery
├── .gitignore                  # Git ignore rules for OS artifacts and editor files
├── index.html                  # Main single-page portal with all sections and SEO tags
└── README.md                   # Project documentation and deployment guide
```

---

## 🚀 Running Locally

No complicated build steps or npm packages required!

### Method 1: Direct File Opening
Double-click `index.html` in your file explorer to open it in any modern browser (Chrome, Edge, Firefox, Safari).

### Method 2: Local HTTP Server (Recommended)

Using **VS Code Live Server**:
1. Open the repository in VS Code.
2. Right-click `index.html` and select **"Open with Live Server"**.

Using **Python**:
```bash
# Python 3
python -m http.server 8000
```
Navigate to `http://localhost:8000` in your web browser.

Using **Node.js (`npx serve`)**:
```bash
npx serve .
```

---

## ⚙️ Configuration & Customization

1. **Changing Contact Phone Numbers & WhatsApp**:
   - Update WhatsApp float URL in `index.html`:
     ```html
     <a href="https://wa.me/91XXXXXXXXXX" class="whatsapp-float" target="_blank">
     ```
   - Update phone link buttons:
     ```html
     <a href="tel:+91XXXXXXXXXX" class="btn btn-secondary">
     ```
2. **Updating Schema.org Organization Data**:
   - Open `index.html` and modify the `<script type="application/ld+json">` block to update company addresses, phone numbers, or official social links.
3. **Updating Products**:
   - Locate the `#products` section in `index.html` to add new cattle feed formulations, packaging sizes (e.g., 50kg bags), and nutritional specs (Crude Protein, Crude Fiber, TDN).

---

## 🌐 Deployment

This static site can be hosted on any web server or static platform:

### 1. GitHub Pages (Free & Instant)
1. Go to repository **Settings** on GitHub.
2. Navigate to **Pages** in the left sidebar.
3. Under **Branch**, select `main` and `/ (root)`.
4. Click **Save**. Your site will be live at `https://01mrabhi.github.io/Rajroop-Feed-Website/`.

### 2. Custom Domain with Vercel / Netlify / Hostinger
- Point your custom domain (e.g. `rajroopfeed.com`) DNS A-records or CNAME to your hosting provider.
- Upload repository root directly; no build command required (`output directory: .`).

---

## 📬 Business & Dealer Inquiries

- **Brand**: Rajroop Livestock Feed
- **Official Website**: [www.rajroopfeed.com](https://www.rajroopfeed.com/)
- **Phone**: +91 98887 39782 / +91 94164 29782
- **Developer**: Abhishek ([@01mrabhi](https://github.com/01mrabhi))

---

## 📄 License

Copyright © 2001-2026 Rajroop Livestock Feed. All rights reserved.
Code and website structure available under the [MIT License](LICENSE).
