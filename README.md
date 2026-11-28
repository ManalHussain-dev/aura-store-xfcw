# AURA — Minimalist Luxury E-Commerce & Audio Storefront

A high-performance, design-forward luxury e-commerce storefront engineered for high-fidelity audio equipment. Built with React 19, Tailwind CSS v4, Motion, and an interactive Stripe checkout simulation.

![AURA Storefront Banner](https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Project Overview

**AURA** is designed as a premier e-commerce portfolio project demonstrating full-stack frontend capabilities, state persistence, dynamic pricing calculations, and smooth micro-interactions that elevate brand prestige.

* **Developer**: Manal Hussain
* **Tech Stack**: React 19, Vite, Tailwind CSS v4, Motion
* **Category**: E-Commerce & Retail Experience

---

## 🛠️ Key Architectural Features

### 1. 🛍️ Dynamic Slide-Over Shopping Cart
* Animated slide-over drawer powered by Motion with backdrop blur.
* Real-time subtotal, discount, sales tax (8.5%), and final total calculation.
* **Dynamic Free Shipping Progress Bar**: Automatically calculates remaining amount needed to unlock free worldwide express shipping.
* Quantity increment/decrement and item removal with smooth transitions.

### 2. 💳 Multi-Step Stripe Checkout Simulation
* **Step 1 — Shipping & Delivery**: Contact and address capture with an instant **"Autofill Demo Client (1-Click)"** button for client evaluation.
* **Step 2 — Stripe Payment Simulation**: Credit card format validation, dynamic card brand detection (Visa, MC, Amex), and 256-bit SSL encrypted badges.
* **Step 3 — Order Confirmation Receipt**: Real-time order ID generation (`AURA-ORD-XXXXXX`), DHL tracking estimate, printable receipt action, and confetti celebration.

### 3. 🏷️ Promo Code Discount Engine
* Built-in promo validation engine supporting:
  * `UPWORK20` — 20% off entire order
  * `FREESHIP` — Complimentary worldwide express shipping
  * `STUDENT10` — 10% student discount

### 4. 🌐 Real-Time Multi-Currency Conversion
* Instant price conversion across **USD ($)**, **EUR (€)**, **GBP (£)**, and **CAD (CA$)** updating all catalog cards, modals, and checkout items on the fly.

### 5. 🔍 Instant Search, Filters & Sorting
* Category filter pills (*All, Over-Ear, In-Ear, Hi-Fi & DAC, Studio Monitors, Portable, Accessories*).
* Dynamic live search bar matching product names, categories, and acoustics specs.
* In-Stock only filter toggle and sorting by *Featured, Price (Low to High), Price (High to Low)*, and *Top Rated*.

### 6. 👁️ Product Quick-View Modal & Wishlist
* Deep-dive modal with image gallery thumbnails, acoustic specifications table, and color finish selector.
* Persistent wishlist and cart state synchronized with `localStorage`.

---

## 💻 Tech Stack & Dependencies

* **Framework**: React 19, Vite 8
* **Styling**: Tailwind CSS v4, Custom CSS utilities
* **Animations**: Motion (`motion/react`), Canvas Confetti
* **Icons**: Lucide Icons
* **Persistence**: Web Storage API (`localStorage`)

---

## 🚀 Quick Start Locally

```bash
# Clone the repository
git clone https://github.com/ManalHussain-dev/aura-store.git

# Enter project directory
cd aura-store

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
