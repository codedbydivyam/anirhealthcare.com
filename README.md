 
# 🏥 Anir Healthcare – Professional Medical Web Platform

A production-grade React frontend for **Anir Healthcare**, rebuilt from a static HTML/CSS/JS site into a fully modular, responsive, and professional SaaS-level medical platform.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 (functional components + hooks) |
| Styling | Tailwind CSS 3 |
| Routing | React Router v6 |
| State Management | Redux Toolkit |
| API Handling | Axios |
| Animations | CSS keyframes + Framer Motion ready |
| Fonts | Playfair Display + DM Sans (Google Fonts) |

---

## 📁 Project Structure

```
anir-healthcare/
├── public/
│   ├── index.html
│   └── images/              ← All original images (logo, slides)
│       ├── anir-logo.jpg
│       ├── favicon.jpg
│       └── slide1–10.png
├── src/
│   ├── App.js               ← Root component + Router
│   ├── index.js             ← Entry point
│   ├── index.css            ← Tailwind directives + global styles
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.js          ← Reusable badge/pill
│   │   │   ├── ScrollToTop.js    ← Scroll-to-top button
│   │   │   └── SectionHeader.js  ← Animated section titles
│   │   ├── layout/
│   │   │   ├── Navbar.js         ← Sticky navbar with mobile drawer
│   │   │   └── Footer.js         ← Full footer with links + social
│   │   └── sections/
│   │       ├── HeroSection.js    ← Animated landing hero
│   │       ├── ImageSlider.js    ← 10-image product gallery carousel
│   │       ├── StatsSection.js   ← Animated stat counters
│   │       ├── ProductCard.js    ← Individual product card
│   │       ├── ProductsPreview.js← Featured 6 products on home
│   │       ├── WhyUsSection.js   ← Company values
│   │       ├── CTABanner.js      ← Call-to-action banner
│   │       └── ContactForm.js    ← Redux-connected contact form
│   │
│   ├── pages/
│   │   ├── HomePage.js      ← / route
│   │   ├── ProductsPage.js  ← /products (filter + search)
│   │   ├── AboutPage.js     ← /about
│   │   └── ContactPage.js   ← /contact
│   │
│   ├── hooks/
│   │   ├── useScrollAnimation.js ← IntersectionObserver hook
│   │   └── useSlider.js          ← Carousel state hook
│   │
│   ├── store/
│   │   ├── index.js         ← Redux store config
│   │   ├── uiSlice.js       ← UI state (nav, search)
│   │   └── contactSlice.js  ← Contact form + async thunk
│   │
│   └── utils/
│       └── data.js          ← All products, slides, stats data
│
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js **v16+** (v18+ recommended)
- npm v8+ or yarn

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm start
```
Opens at **http://localhost:3000**

### 3. Build for production
```bash
npm run build
```
Output in `/build` folder, ready for deployment.

---

## 🌐 Pages & Features

### Home (`/`)
- Full-screen hero with rotating tagline animation
- Stats banner (18+ products, 10+ categories, 100% quality)
- Featured 6 products preview grid
- 10-image product gallery with auto-play carousel + thumbnails
- Company values section
- CTA banner

### Products (`/products`)
- All 18 products displayed in a grid
- **Live search** by name, description, or category
- **Category filter** (12 categories: Nutrition, Vitamins, Bone Health, etc.)
- Animated product cards with category badges, icons, and gradients

### About (`/about`)
- Company story with logo feature image
- Mission & Vision cards
- Core values grid
- Office address + contact details

### Contact (`/contact`)
- Redux-connected contact form with validation
- Contact info cards (address, email, phone, hours)
- Social media links (Instagram + Facebook)
- Google Maps CTA link

---

## 🎨 Design System

### Colors
```js
primary:  #1d4ed8  (Blue)
accent:   #06b6d4  (Cyan)
navy:     #0f2560  (Dark Navy)
green:    #10b981  (Medical Green)
```

### Typography
- **Display / Headings**: Playfair Display (serif)
- **Body / UI**: DM Sans (sans-serif)

### Reusable CSS Classes (in index.css)
```css
.btn-primary      /* Blue rounded CTA button */
.btn-outline      /* Outlined blue button */
.section-heading  /* Large serif heading */
.section-subheading /* Small uppercase eyebrow */
.card             /* White card with shadow */
.nav-link         /* Animated underline nav link */
.glass            /* Frosted glass effect */
.text-gradient    /* Hero gradient text */
```

---

## 🔧 Customization

### Adding a New Product
Edit `src/utils/data.js` → add to the `products` array:
```js
{
  id: 19,
  name: "NEW-PRODUCT",
  category: "Vitamins",
  tagline: "Short tagline",
  description: "Full ingredient description",
  icon: "💊",
  color: "from-blue-500 to-cyan-400",
  badge: null,
}
```

### Adding a New Slide Image
1. Place image in `public/images/slideN.png`
2. Add to `slides` array in `src/utils/data.js`

### Connecting a Real Contact API
Edit `src/store/contactSlice.js` → replace the mock `setTimeout` with an Axios call:
```js
const response = await axios.post('/api/contact', formData);
return response.data;
```

---

## 📦 Deployment

### Netlify
```bash
npm run build
# Drag & drop the /build folder to Netlify
```

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://yourusername.github.io/anir-healthcare"
npm run build && npx gh-pages -d build
```

---

## 📋 All 18 Products

| # | Product | Category |
|---|---------|----------|
| 1 | ANIPRO | Nutrition |
| 2 | ANITOP-DSR | Gastro |
| 3 | ANROMIN | Neurology |
| 4 | ANROVIT-GOLD | Vitamins |
| 5 | ANROVIT | Vitamins |
| 6 | ANRO-SP | Pain Relief |
| 7 | ANROMIN-LC | Nutrition |
| 8 | CLAVINIR-CV 625 | Antibiotics |
| 9 | ANROGEL | Topical |
| 10 | KALNIR | Bone Health |
| 11 | KALNIR-ORTHO | Bone Health |
| 12 | KALNIR-PLUS | Bone Health |
| 13 | KALNIR-D3 60K | Vitamins |
| 14 | CALNIR SUSPENSION | Bone Health |
| 15 | ANROZYME | Digestive |
| 16 | ANROVIT SYRUP | Vitamins |
| 17 | ANRODEX-LS | Respiratory |
| 18 | LIVNIR-DS | Liver |

---

*© Anir Healthcare – Celebrating Wellness 🌿*

