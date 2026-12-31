# Home Construction — Landing Page

A luxury architecture & construction landing page built with **React + Vite + Tailwind CSS v4** for a Cameroonian construction company.

## Screenshots

### Hero Section

![Hero](./public/home.png)

### About & Services

![About & Services](./public/about.png)

### Projects, Featured & Testimonials

![Projects & Testimonials](./public/testimonies.png)

## Tech Stack

- React 18 (Vite)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React (icons)
- Framer Motion (installed, ready for animations)

## Project Architecture

```text
src/
├── assets/                 # Local images/logos
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx      # Top navigation + consultation CTA
│   │   └── Footer.jsx      # Legal bar, socials, copyright
│   ├── sections/
│   │   ├── Hero.jsx        # Section 1: Fullscreen hero + stats
│   │   ├── About.jsx       # Section 2: Studio intro + features
│   │   ├── Services.jsx    # Section 3: 6 service cards
│   │   ├── Projects.jsx    # Section 4: 4-image gallery
│   │   ├── Featured.jsx    # Section 5: Featured project
│   │   ├── Testimonials.jsx# Section 6: Client review
│   │   └── CTA.jsx         # Section 7: Consultation banner
│   └── ui/
│       ├── Button.jsx      # Reusable pill button
│       └── SectionTitle.jsx# Uppercase section label
├── pages/
│   └── LandingPage.jsx     # Section assembler
├── App.jsx                 # Root component
├── main.jsx                # Entry point
└── index.css               # Tailwind v4 import + theme tokens
```
