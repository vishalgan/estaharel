# Estaharel's Limited — Website

A modern, production-quality corporate website for Estaharel's Limited, built with Next.js 14 (App Router), Tailwind CSS, and TypeScript.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher — download at [nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)

### Installation

1. **Unzip** this folder to your computer
2. Open a **terminal** (or Command Prompt on Windows)
3. Navigate to the project folder:
   ```bash
   cd estaharel
   ```
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open your browser at **http://localhost:3000**

---

## 📁 Project Structure

```
estaharel/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles + Tailwind
│   ├── waste-management/
│   │   └── page.tsx            # Waste Management page
│   ├── construction/
│   │   └── page.tsx            # Construction & Engineering page
│   ├── manpower/
│   │   └── page.tsx            # Manpower Supply page
│   └── contact/
│       └── page.tsx            # Contact page (with form)
├── components/
│   ├── Navbar.tsx              # Sticky navigation bar
│   ├── Footer.tsx              # Site footer
│   ├── ServiceCard.tsx         # Reusable service card
│   └── SectionWrapper.tsx      # Page section layout wrapper
├── tailwind.config.js          # Custom colors & fonts
├── next.config.js
└── package.json
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Navy (primary) | `#0B1F3A` |
| Teal (accent) | `#0E9F8E` |
| Heading font | Sora (Google Fonts) |
| Body font | DM Sans (Google Fonts) |

---

## 🏗️ Building for Production

```bash
npm run build
npm start
```

---

## 🌐 Deployment

This project can be deployed to:
- **[Vercel](https://vercel.com)** (recommended — free tier available, just connect your GitHub repo)
- **Netlify**
- Any Node.js hosting provider

---

## ✏️ Customisation

- **Colors**: Edit `tailwind.config.js` → `theme.extend.colors`
- **Content**: Edit the respective `page.tsx` files in the `app/` folder
- **Contact form**: The form currently simulates a submission. To send real emails, integrate with [Resend](https://resend.com), [EmailJS](https://emailjs.com), or a backend API route.

---

*Built for Estaharel's Limited, Port Harcourt, Nigeria.*
