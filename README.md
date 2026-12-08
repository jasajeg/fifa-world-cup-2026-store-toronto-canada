Jasakan Jegatheesvaran

Computer Engineering Student @ Toronto Metropolitan University (TMU)

FIFA World Cup 2026 Toronto Volunteer

# ⚽ FIFA World Cup 2026™ Toronto — E-Commerce Storefront

A fast, responsive, fan-first e-commerce web application built from scratch with vanilla HTML, CSS, JavaScript, and JSON. Designed to give local and international football fans a seamless way to browse and shop tournament merchandise without slow load times or confusing checkout flows.

🔗 **Live Demo:** `https://jasajeg.github.io/fifa-world-cup-2026-store-toronto-canada/index.html`

---

## 💡 The Story Behind This Project

During the summer of 2026, I had the privilege of volunteering across all six Toronto matches of the FIFA World Cup 2026. Representing my home city on a global stage and welcoming fans from around the world was an unforgettable experience—and it inspired me to channel my love for Toronto and the tournament into a real-world software project.

While talking with visiting fans, I noticed how frustrating typical tournament merch sites can be: heavy pages that lag on mobile data, cluttered navigation, and confusing currency conversions for international visitors. I built this storefront to solve those exact pain points and create a clean, welcoming shopping experience worthy of the tournament.

---

## 🎯 Problems It Solves for Users

* **Eliminates Currency Confusion:** International fans can toggle currencies on the fly without doing mental math—every product card and cart subtotal updates instantly.
* **Fixes Slow, Cluttered Browsing:** By ditching heavy frameworks and dynamically rendering a lightweight JSON catalog, the storefront loads quickly even on mobile connections and lets users filter 50+ items with zero page reloads.
* **Prevents Lost Carts & Pricing Bugs:** Shopping cart state persists across page refreshes using `localStorage`, and all totals are recalculated from a single base-currency source of truth to prevent rounding errors or desynced subtotals when switching currencies.

---

## ✨ Key Features

* **50-SKU Modular Product Catalog:** Driven by a structured JSON data layer so new jerseys, accessories, and collectibles can be added or updated without touching HTML.
* **Dynamic Category Filtering:** Instant client-side filtering to help fans jump straight to the gear they want.
* **Real-Time Multi-Currency Pricing:** Live currency switching that cleanly recalculates item prices and cart subtotals across the entire UI.
* **Persistent Shopping Cart:** Full add, remove, and quantity-adjustment controls backed by `localStorage` so users never lose their selections on refresh.
* **Responsive, Mobile-First Layout:** Tested across desktop and mobile viewports so fans can browse comfortably from anywhere.

---

## 🛠️ Tech Stack & Engineering Highlights

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
* **Data Layer:** Structured JSON (`products.json`) with dynamic DOM rendering
* **State Management:** Client-side `localStorage` persistence with a single source of truth for base-currency pricing
* **Deployment:** GitHub Pages

---

## 🚀 Running Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/jasajeg/](https://github.com/jasajeg/)<your-repo-name>.git
