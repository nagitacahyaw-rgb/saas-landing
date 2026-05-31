# Flux — Animated SaaS Landing Page

> Project mini Next.js + React + **Framer Motion** — dibuat sebagai referensi dari tutorial:
> - [Part 1](https://youtu.be/ZZqIR0ru0I4) — Hero, Logo Ticker, Introduction, Features, Integrations
> - [Part 2](https://youtu.be/ivAq5lJfpnM) — FAQs, Call to Action

**Stack:** Next.js 14 · React 18 · TypeScript · Tailwind CSS · **Framer Motion 11**

---

## 🗂️ Struktur Project

```
saas-landing/
├── app/
│   ├── layout.tsx         ← Root layout (Server Component)
│   ├── page.tsx           ← Assembles all sections (Server Component)
│   └── globals.css        ← CSS variables + base styles
├── sections/
│   ├── Hero.tsx           ← "use client" — drag + entrance animations
│   ├── LogoTicker.tsx     ← "use client" — infinite horizontal scroll
│   ├── Introduction.tsx   ← "use client" — scroll-synced word highlight
│   ├── Features.tsx       ← "use client" — whileInView + whileHover
│   ├── Integrations.tsx   ← "use client" — dual animating columns
│   ├── FAQs.tsx           ← "use client" — AnimatePresence accordion
│   └── CallToAction.tsx   ← "use client" — useAnimate speed control
└── components/
    └── Tag.tsx            ← Reusable label (Server Component)
```

---

## 📚 Yang Dipelajari

### 1. Framer Motion — Library Animasi

Framer Motion adalah library animasi untuk React. Diinstal dengan:
```bash
npm install framer-motion
```

Konsep dasar: ganti `<div>` dengan `<motion.div>`, lalu tambahkan props animasi.

```tsx
// Animasi masuk sederhana
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Hello!
</motion.div>
```

---

### 2. Drag Gesture — Hero Easter Egg

`drag` prop membuat elemen bisa di-drag oleh user.  
`useDragControls` memberikan kontrol programmatic atas drag behavior.  
`whileDrag` animasi yang aktif saat elemen sedang di-drag.

```tsx
const controls = useDragControls();

<motion.div
  drag
  dragControls={controls}
  dragMomentum={false}   // tidak ada momentum setelah dilepas
  whileDrag={{ scale: 1.05 }}
>
  Drag me!
</motion.div>
```

**Dipakai di:** `sections/Hero.tsx` (card yang bisa di-drag-drag oleh visitor)

---

### 3. Infinite Loop Animation — Logo Ticker

Trik untuk membuat loop tanpa jump/jolt:
1. Duplicate array items: `[...items, ...items]`
2. Animate dari `x: 0` ke `x: -50%`
3. Karena item di-duplicate, saat set pertama selesai, set kedua sudah di posisi awal

```tsx
<motion.div
  className="flex gap-8 w-max"
  animate={{ x: "-50%" }}
  transition={{ duration: 20, ease: "linear", repeat: Infinity }}
>
  {[...logos, ...logos].map((logo, i) => (
    <span key={i}>{logo}</span>
  ))}
</motion.div>
```

**Dipakai di:** `sections/LogoTicker.tsx` dan `sections/Integrations.tsx`

---

### 4. Scroll-Synced Animation — Introduction

`useScroll` melacak posisi scroll relative ke sebuah elemen.  
`useTransform` mengkonversi nilai scroll → nilai animasi.

```tsx
const ref = useRef(null);

const { scrollYProgress } = useScroll({
  target: ref,
  offset: ["start 0.8", "end 0.2"], // mulai animasi saat 80% dari atas viewport
});

// Setiap kata punya range opacity berdasarkan index-nya
const opacity = useTransform(scrollYProgress, [0.2, 0.5], [0.15, 1]);

<motion.span style={{ opacity }}>word</motion.span>
```

**Dipakai di:** `sections/Introduction.tsx`

---

### 5. whileInView + whileHover — Features

`whileInView` animasi yang trigger saat elemen masuk viewport (scroll reveal).  
`whileHover` animasi yang aktif saat mouse hover.  
`viewport={{ once: true }}` pastikan animasi hanya jalan sekali.

```tsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-40px" }}
  transition={{ duration: 0.4, delay: index * 0.07 }}
  whileHover={{ y: -4, scale: 1.01 }}
>
  Feature Card
</motion.div>
```

Stagger effect: setiap card delay-nya berbeda (`delay: i * 0.07`) sehingga muncul satu per satu.

**Dipakai di:** `sections/Features.tsx`

---

### 6. AnimatePresence — FAQ Accordion

`AnimatePresence` adalah wrapper yang memungkinkan animasi **exit** — animasi saat elemen dihapus dari DOM.  
Tanpa `AnimatePresence`, elemen akan langsung hilang tanpa animasi.

```tsx
<AnimatePresence>
  {isOpen && (
    <motion.div
      key="answer"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}    // ← exit hanya bisa dengan AnimatePresence
      transition={{ duration: 0.3 }}
    >
      {answer}
    </motion.div>
  )}
</AnimatePresence>
```

**Dipakai di:** `sections/FAQs.tsx`

---

### 7. useAnimate + Dynamic Speed Control — CTA

`useAnimate` memberikan kontrol programmatic penuh atas animasi — bisa diubah secara dinamis.  
Ini dipakai untuk mengontrol kecepatan animasi berdasarkan hover state.

```tsx
const [scope, animate] = useAnimate();
const animationRef = useRef(null);

useEffect(() => {
  // Simpan instance animasi ke ref
  animationRef.current = await animate(scope.current, { x: "-50%" }, {
    duration: 25, ease: "linear", repeat: Infinity
  });
}, []);

useEffect(() => {
  if (!animationRef.current) return;
  // Ubah kecepatan: 0.4 saat hover, 1 saat normal
  animationRef.current.speed = isHovered ? 0.4 : 1;
}, [isHovered]);
```

**Dipakai di:** `sections/CallToAction.tsx`

---

### 8. Server vs Client Components (Next.js)

Framer Motion memerlukan browser APIs (`window`, `document`) — sehingga semua section yang pakai motion harus jadi **Client Component** (`"use client"`).

| Component           | Type   | Alasan |
|---------------------|--------|--------|
| `app/page.tsx`      | Server | Hanya assembles sections, tidak perlu browser API |
| `app/layout.tsx`    | Server | Hanya wraps children |
| `components/Tag.tsx`| Server | Hanya HTML biasa |
| `sections/Hero.tsx` | Client | Pakai `motion`, `useDragControls` |
| `sections/LogoTicker.tsx` | Client | Pakai `motion` |
| Semua section lain  | Client | Pakai Framer Motion |

Pola yang bener: **Server Component → import → Client Component** tetap valid di Next.js.

---

### 9. Konsep Next.js yang Dipakai

- **App Router** — file-based routing di `app/` directory
- **layout.tsx** — shared wrapper dengan metadata
- **Server Components** — default di App Router, lebih performant
- **Client Components** — `"use client"` directive untuk interaktivitas
- **Metadata API** — `export const metadata` untuk `<head>` management
- **Tailwind CSS** — utility-first styling dengan `container`, responsive classes

---

## 🚀 Cara Menjalankan

```bash
# Clone + install
git clone https://github.com/username/saas-landing.git
cd saas-landing
npm install

# Development
npm run dev
# → http://localhost:3000

# Production build
npm run build && npm start
```

---

## 🌐 Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Atau langsung import GitHub repo di vercel.com — auto-detect Next.js, free hosting.

---

## 🎬 Section Breakdown

| Section       | Animasi utama                                  | File |
|---------------|------------------------------------------------|------|
| Hero          | Entrance stagger + draggable Easter egg        | `sections/Hero.tsx` |
| Logo Ticker   | Infinite horizontal scroll                     | `sections/LogoTicker.tsx` |
| Introduction  | Per-word opacity driven by scroll position     | `sections/Introduction.tsx` |
| Features      | whileInView stagger + whileHover lift          | `sections/Features.tsx` |
| Integrations  | Dual columns scroll up & down independently    | `sections/Integrations.tsx` |
| FAQs          | AnimatePresence height expand/collapse         | `sections/FAQs.tsx` |
| Call to Action| useAnimate speed control on hover + color shift| `sections/CallToAction.tsx` |

---

## 👤 Author

**Gigi Pratama** · Information Systems · Institut Teknologi Bandung (ITB)
