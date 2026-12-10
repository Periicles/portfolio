import type { Locale } from '@/i18n/config'

export type Project = {
    title: string
    description: string
    technologies: string[]
    link?: string
    github?: string
}

export const projects: Record<Locale, readonly Project[]> = {
    fr: [
        {
            title: "Pharmalingo",
            description: "Application web façon Duolingo pour apprendre les médicaments : molécule (DCI), noms commerciaux et famille pharmacologique. Leçons courtes (QCM, appariement, saisie), 529 molécules sur 12 aires thérapeutiques, decks par service hospitalier, comptes, XP, niveaux, streaks, 29 succès, répétition espacée, amis et classement hebdomadaire. Responsive du 5,4\" au desktop, installable en PWA.",
            technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "PostgreSQL", "Vitest", "Playwright", "Vercel"],
            link: "https://pharmalingo.paulragueneau.com",
            github: "https://github.com/Periicles/Pharmalingo",
        },
        {
            title: "NotchBar",
            description: "Application macOS minimaliste qui exploite l'encoche physique du Mac pour afficher la progression de l'événement de calendrier en cours. Six états contextuels révélés au survol, accès au calendrier via EventKit, rendu SwiftUI sans aucune dépendance externe.",
            technologies: ["Swift", "SwiftUI", "EventKit", "AppKit", "SPM"],
            link: "https://periicles.github.io/Notchapp/",
            github: "https://github.com/Periicles/Notchapp",
        },
        {
            title: "Petfriendly Locator",
            description: "Application web communautaire pour découvrir et partager les lieux pet-friendly de la région bordelaise : carte interactive, ajout de lieux, profils utilisateurs, système d'avis et espace de modération. Conteneurisée avec Docker et déployée via une CI/CD GitHub Actions.",
            technologies: ["Next.js 16", "TypeScript", "React 19", "Prisma", "PostgreSQL", "Mapbox GL JS", "Auth.js", "Tailwind CSS", "Docker"],
            link: "https://github.com/Periicles/petfriendlylocator",
            github: "https://github.com/Periicles/petfriendlylocator",
        },
        {
            title: "Ce portfolio",
            description: "Site Next.js prérendu, pensé comme un projet de production : formulaire de contact via une Server Action et Resend avec validation, honeypot et limitation de débit, en-têtes de sécurité durcis (CSP, HSTS, COOP), SEO complet et accessibilité WCAG 2.1 AA. Tests Vitest, détection de secrets et build vérifiés en CI à chaque PR.",
            technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Resend", "Vitest", "GitHub Actions", "Vercel"],
            link: "https://www.paulragueneau.com",
            github: "https://github.com/Periicles/portfolio",
        },
    ],
    en: [
        {
            title: "Pharmalingo",
            description: "Duolingo-style web app to learn medications: molecule (INN), brand names and pharmacological family. Short lessons (multiple-choice, matching, typing), 529 molecules across 12 therapeutic areas, decks per hospital service, accounts, XP, levels, streaks, 29 achievements, spaced repetition, friends and a weekly leaderboard. Responsive from a 5.4\" phone to desktop, installable as a PWA.",
            technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "PostgreSQL", "Vitest", "Playwright", "Vercel"],
            link: "https://pharmalingo.paulragueneau.com",
            github: "https://github.com/Periicles/Pharmalingo",
        },
        {
            title: "NotchBar",
            description: "Minimalist macOS app that turns the Mac's physical notch into a progress bar for the current calendar event. Six contextual states revealed on hover, calendar access through EventKit, SwiftUI rendering with zero external dependencies.",
            technologies: ["Swift", "SwiftUI", "EventKit", "AppKit", "SPM"],
            link: "https://periicles.github.io/Notchapp/",
            github: "https://github.com/Periicles/Notchapp",
        },
        {
            title: "Petfriendly Locator",
            description: "Community web app to discover and share pet-friendly places around Bordeaux: interactive map, place submissions, user profiles, reviews and a moderation area. Containerized with Docker and deployed through a GitHub Actions CI/CD pipeline.",
            technologies: ["Next.js 16", "TypeScript", "React 19", "Prisma", "PostgreSQL", "Mapbox GL JS", "Auth.js", "Tailwind CSS", "Docker"],
            link: "https://github.com/Periicles/petfriendlylocator",
            github: "https://github.com/Periicles/petfriendlylocator",
        },
        {
            title: "This portfolio",
            description: "Prerendered Next.js site built like a production project: contact form through a Server Action and Resend with validation, honeypot and rate limiting, hardened security headers (CSP, HSTS, COOP), full SEO and WCAG 2.1 AA accessibility. Vitest tests, secret scanning and build checked in CI on every PR.",
            technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Resend", "Vitest", "GitHub Actions", "Vercel"],
            link: "https://www.paulragueneau.com",
            github: "https://github.com/Periicles/portfolio",
        },
    ],
}
