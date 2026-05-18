<div align="center">

# Portfolio v2 — Yuri Loureiro

**Personal portfolio built from scratch with Next.js 16, React 19, TypeScript and Tailwind 4.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)

[🌐 Live Site](https://www.loureiroyuri.com) · [💼 LinkedIn](https://linkedin.com/in/loureirayuri) · [✉️ Contact](mailto:hello@loureiroyuri.com)

![Portfolio Preview](./public/og-image.png)

</div>

---

## About

Portfolio designed and developed from scratch with a **code-first aesthetic** inspired by modern code editors. Built as a showcase of front-end engineering, UX/UI design and attention to detail — featuring smooth animations, full internationalization (PT/EN), accessibility considerations and a polished dark theme with lime accents.

This is the second iteration of my personal site, rebuilt entirely with modern React patterns, Server Components and the App Router.

---

## Tech Stack

### Core

- **[Next.js 16](https://nextjs.org/)** — App Router, Server Components, SSG
- **[React 19](https://react.dev/)** — latest features and patterns
- **[TypeScript 5](https://www.typescriptlang.org/)** — full type safety
- **[Tailwind CSS 4](https://tailwindcss.com/)** — utility-first styling

### UI & Animations

- **[Framer Motion](https://www.framer.com/motion/)** — page transitions & micro-interactions
- **[Lucide React](https://lucide.dev/)** — icon system
- **[Simple Icons](https://simpleicons.org/)** — tech stack icons

### State & i18n

- **React Context API** — language management (PT/EN)
- **Custom translation system** — type-safe i18n

### Infrastructure

- **[Resend](https://resend.com/)** — transactional email (contact form)
- **[Vercel](https://vercel.com/)** — hosting & analytics

### Fonts

- **JetBrains Mono** — headlines & code
- **Inter** — body text

---

## Features

- 🎨 **Dark code-first theme** with lime green accent (`#D4F542`)
- 🌍 **Full internationalization** (Portuguese & English)
- 📱 **Fully responsive** — mobile, tablet, desktop
- ⚡ **Optimized performance** — SSG + image optimization
- 🎬 **Smooth animations** with Framer Motion
- 📧 **Working contact form** powered by Resend
- 📄 **Dynamic CV download** based on selected language
- 🔍 **SEO-ready** — metadata, OG image, sitemap, robots
- ♿ **Accessibility-conscious** — semantic HTML, keyboard navigation
- 🎯 **Case-study project pages** with deep-dive content

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm / pnpm / yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/yuriiloureiro/portfolio-v2.git
cd portfolio-v2

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# then edit .env.local with your Resend API key
```
