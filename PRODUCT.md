# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: React with Vite, chosen from the requested preferred technologies for a mobile-first, GitHub Pages-compatible interactive experience. Motion is implemented with focused CSS and React state so the page stays lightweight on QR-launched phones.

## Users

The primary visitor is Dharani, opening the site on a phone after scanning a QR code attached to a Kinder Joy birthday gift from Keshav.

## Product Purpose

“A Little Surprise” is a friendly, non-romantic interactive birthday experience from Keshav. Krishna guides Dharani through name verification, a cinematic Vrindavan sequence, an interactive garden, a Kinder Joy surprise, a handmade origami butterfly, optional local-only feedback, and a peaceful goodbye. Success means the visit feels personal, magical, calm, and memorable while remaining easy to complete or skip.

## Positioning

The experience works like a miniature animated Indian storybook: one consistent cartoon Krishna character, using the exact supplied `pet` artwork, performs the narrative through scene-specific expressions, gestures, locally handled choices, and connected speech bubbles rather than presenting a conventional greeting card.

## Operating Context

- Primarily launched from a printed QR code on Android and iPhone browsers.
- Used in a short, gift-opening moment where fast loading, touch comfort, and immediate clarity matter.
- Optional audio must remain off until the visitor enables it.

## Capabilities and Constraints

- Nine-stage journey: playful Dharani-only name check, welcome, 20–25 second cinematic, interactive garden, Kinder Joy presentation, butterfly choice, optional five-star rating, optional one-word description, and goodbye.
- Name validation is case-insensitive, trims surrounding whitespace, allows unlimited retries, and is explicitly not security or authentication.
- Preserve all supplied messages, the two butterfly branches, Keshav’s name, and the optional response flows.
- Provide cinematic skip/replay, story navigation, full replay/reset, optional music control, and reduced-motion support.
- All interactions and responses remain in volatile browser state. No analytics, tracking, persistence, network submission, login, notification, or remote recording.
- Deployable as static files on GitHub Pages.
- Artwork must be original or appropriately licensed and must not depend on fragile external image links.
- No romantic framing, hearts, proposals, devotional claims, or requests for a response.

## Brand Commitments

- Neutral browser title and header name: “A Little Surprise”. Do not display “The Little Butterfly” as a title.
- Character: reuse the exact 2D Krishna raster artwork supplied in `pet/assets`, preserving its face, costume, colours, ornaments, garland, peacock feather, flute, and illustration style throughout the website.
- The supplied character is a flat sprite/action-sheet system rather than a layered rig; animation must respect that limitation and never claim independent limb, eye, hair, or cloth articulation that the files do not contain.
- Classical Indian visual culture and modern cinematic animation must coexist respectfully.
- Voice is warm, concise, cheerful, and friendly.

## Evidence on Hand

- The complete supplied copy, scene sequence, palette, interaction requirements, privacy constraints, and character direction are in the user-provided brief.
- Reusable Krishna artwork is available at `pet/assets/krishna.png`, `pet/assets/krishna-walk.png`, and `pet/assets/krishna-actions.png`, with prompt provenance beside each file.
- The existing website already provides React/Vite scene management, illustrated Vrindavan backgrounds, local synthesized flute audio, speech bubbles, particles, butterflies, and decorative SVG elements.
- No factual claims, testimonials, analytics, or visitor data may be invented.

## Product Principles

1. Let one consistent character carry the story.
2. Make the mobile gift-opening moment effortless.
3. Prefer a few authored cinematic moments over ornamental feature overload.
4. Keep every interaction private, optional, and pressure-free.
5. Treat religious imagery with warmth and visual respect without impersonating teachings.

## Accessibility & Inclusion

- Responsive from small phones through desktop.
- Keyboard-visible controls and readable contrast.
- Touch targets sized for mobile use.
- Respect `prefers-reduced-motion` and avoid flashing or forced audio.
- All primary text remains live HTML rather than baked into artwork.
