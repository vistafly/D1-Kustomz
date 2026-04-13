# D1 Kustomz & Restorationz — Website

Marketing site for D1 Kustomz & Restorationz, a Selma, CA auto body and restoration shop serving Selma and the surrounding areas.

Built with **Next.js 16** (App Router) + **Tailwind CSS v4** + **Firebase** (Firestore) for the contact form.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Firebase

The contact form writes submissions to a Firestore `contacts` collection. Until you set this up, the form will show an error telling visitors to call or email directly — so you can run the site locally without Firebase if you want.

**Create a Firebase project:**

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a new project (or use an existing one).
2. In the project, go to **Build → Firestore Database → Create database**. Start in **production mode**, pick a region near Central California (e.g. `us-west1`).
3. Go to **Project Settings → General → Your apps → Web app**. Register a web app (no hosting needed). Copy the `firebaseConfig` values.

**Add env vars:**

Copy `.env.local.example` to `.env.local` and paste in the values:

```bash
cp .env.local.example .env.local
```

**Set Firestore security rules:**

In the Firebase console go to **Firestore Database → Rules** and paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contacts/{doc} {
      allow create: if request.resource.data.keys().hasAll(['name','email','message'])
                    && request.resource.data.name is string
                    && request.resource.data.name.size() > 0
                    && request.resource.data.name.size() < 200
                    && request.resource.data.email is string
                    && request.resource.data.email.size() < 200
                    && request.resource.data.message is string
                    && request.resource.data.message.size() < 5000;
      allow read, update, delete: if false;
    }
  }
}
```

This lets anyone submit the contact form, but nobody (including the website) can read, edit, or delete submissions — only you, through the Firebase console.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout (fonts, header, footer)
│   ├── page.tsx             # Landing page
│   ├── globals.css          # Tailwind v4 + design tokens
│   ├── services/page.tsx    # Services page
│   └── contact/page.tsx     # Contact page
├── components/
│   ├── Header.tsx           # Sticky nav
│   ├── Footer.tsx
│   ├── Hero.tsx             # Landing hero
│   ├── ServicesGrid.tsx     # 9-service grid (used on / and /services)
│   ├── ServiceCard.tsx
│   ├── About.tsx
│   ├── CTA.tsx              # "Ready to build?" band
│   └── ContactForm.tsx      # Client component → Firestore
└── lib/
    ├── services.ts          # SERVICES array — edit copy here
    ├── shop.ts              # Shop info (phone, email, hours) — edit here
    └── firebase.ts          # Firebase init
```

### Editing content

- **Shop info** (phone, email, address, hours, socials): [src/lib/shop.ts](src/lib/shop.ts)
- **Services** (titles, blurbs, long descriptions, bullets): [src/lib/services.ts](src/lib/services.ts)
- **Landing page sections**: [src/components/Hero.tsx](src/components/Hero.tsx), [src/components/About.tsx](src/components/About.tsx), [src/components/CTA.tsx](src/components/CTA.tsx)
- **Design tokens** (colors, fonts): [src/app/globals.css](src/app/globals.css)

### Checking contact form submissions

In the Firebase console go to **Firestore Database → Data → `contacts`** to see every submission with name, email, phone, vehicle, service, message, and timestamp.

---

## Design

- **Palette**: near-black `#0a0a0a` background, raw-metal grays, deep red accent `#e63946`
- **Type**: Anton (display) + Inter (body), both via `next/font`
- **Visual language**: 1px hairline borders, 0-radius cards, heavy condensed uppercase display type, subtle noise and grid textures. Inspired by boostautoparts.com and txtowmirrors.com.
