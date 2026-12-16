---
name: A Little Surprise
description: A premium animated Krishna storybook set in a moonlit, classical Indian Vrindavan.
colors:
  midnight-blue: "#071426"
  royal-blue: "#123b70"
  antique-gold: "#d4af37"
  antique-gold-light: "#f4d77c"
  peacock-green: "#006d77"
  warm-ivory: "#fff4db"
  story-ink: "#17243d"
  lotus-pink: "#e9a5b5"
  forest-green: "#12382c"
  moonlight-silver: "#dbe7f6"
typography:
  display:
    fontFamily: "Cinzel Decorative, Georgia, serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.9rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.85rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.08rem, 1.75vw, 1.38rem)"
    fontWeight: 500
    lineHeight: 1.48
  label:
    fontFamily: "Poppins, Arial, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
  signature:
    fontFamily: "Great Vibes, cursive"
    fontSize: "clamp(2.1rem, 3.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  field: "9px"
  control: "14px"
  speech: "26px 26px 26px 12px"
  panel: "28px"
  pill: "999px"
spacing:
  xs: "5px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "22px"
  2xl: "24px"
  3xl: "38px"
components:
  button-primary:
    backgroundColor: "{colors.antique-gold-light}"
    textColor: "{colors.midnight-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "13px 24px"
    height: "52px"
  button-ivory:
    backgroundColor: "{colors.warm-ivory}"
    textColor: "{colors.story-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "13px 24px"
    height: "52px"
  speech-bubble:
    backgroundColor: "{colors.warm-ivory}"
    textColor: "{colors.story-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.speech}"
    padding: "clamp(22px, 3.2vw, 34px) clamp(24px, 3.6vw, 38px)"
  text-field:
    backgroundColor: "{colors.warm-ivory}"
    textColor: "{colors.story-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 15px"
    height: "52px"
---

# Design System: A Little Surprise

## Overview

**Creative North Star: "The Moonlit Vrindavan Storybook"**

The interface is a premium animated classical Indian storybook: deep moonlit scenery, antique-gold filigree, warm paper dialogue, and one consistent flat-cartoon Krishna who carries the entire journey. The visual tone is magical and celebratory but calm, respectful, friendly, and explicitly non-romantic.

The first viewport is deliberately anonymous: a full-screen silver-white cloud curtain with warm atmospheric light and no thematic clues. After a short cloud-only beat, the clouds form a neutral name portal containing only the required prompt, field, and Continue action. Correct verification unlocks one continuous butterfly-led transition into the signature Krishna-and-connected-speech-bubble composition. That reveal anchors a centralized eight-scene journey—cloud gate, Krishna welcome, interactive garden, Keshav's birthday, butterfly branch, optional rating, optional Unicode one-word response, and Keshav's goodbye/replay.

**Key Characteristics:**

- Exact supplied Krishna portrait and sprite sheets, reused without visual reinterpretation.
- Layered Vrindavan plates, gold jharokha corners, moonlit atmosphere, particles, lotus, peacock-feather, flute, and butterfly motifs.
- Connected speech bubbles and touch-first controls instead of conventional cards or dashboards.
- Authored scene phases, sprite-frame animation, parallax, transforms, and canvas particles with a reduced-motion equivalent.
- A private, client-only keepsake: responses remain in volatile state and are never stored, tracked, or submitted.
- A suspense-first opening that withholds Krishna, Vrindavan, the butterfly, and all birthday clues until the correct name is accepted.

## Colors

Midnight Blue is the cinematic field after verification; Warm Ivory and Story Ink create the readable paper layer. Antique Gold supplies heritage detail and primary action, Peacock Green marks interactive energy, Lotus Pink is a sparing focus and floral accent, and Moonlight Silver carries the anonymous cloud opening.

### Primary

- **Midnight Blue:** Full-stage base, night overlays, translucent controls, and the visual anchor for every scene.
- **Antique Gold / Antique Gold Light:** Filigree, borders, progress, particles, highlights, and tactile primary actions.

### Secondary

- **Peacock Green:** Active garden objects, audio state, butterfly details, and magical interaction feedback.
- **Royal Blue:** Speech-bubble headings and text-field caret; never body copy on the dark stage.

### Tertiary

- **Lotus Pink:** Flowers, petals, keyboard focus, and rare celebratory accents.
- **Forest Green:** Grounding foliage and classical garden depth.

### Neutral

- **Warm Ivory:** Dialogue paper, high-contrast stage text, stars, and highlights.
- **Story Ink:** Primary text on ivory surfaces.
- **Moonlight Silver:** Clouds and cool night detail.

**The Paper-on-Night Rule.** Long-form story copy lives on Warm Ivory with Story Ink; the midnight stage is reserved for short labels and controls.

**The Gold Is Precious Rule.** Antique Gold frames, rewards, and guides. It does not become a full-screen fill.

## Typography

**Display Font:** Cinzel Decorative (with Georgia fallback)  
**Headline Font:** Cormorant Garamond (with Georgia fallback)  
**Body Font:** Playfair Display (with Georgia fallback)  
**UI Font:** Poppins (with Arial fallback)  
**Signature Font:** Great Vibes (with cursive fallback)

**Character:** The local type suite separates ceremonial titles, warm spoken dialogue, practical controls, and Keshav's handwritten sign-off. Every face is bundled locally; no screen depends on a remote font request.

### Hierarchy

- **Display:** Cinzel Decorative is reserved for the opening title and rare ceremonial moments.
- **Headline:** Cormorant Garamond names scenes, the story brand, and cinematic captions.
- **Body:** Playfair Display carries Krishna's dialogue and visitor input.
- **Label:** Poppins handles uppercase controls, field labels, helper text, and status copy.
- **Signature:** Great Vibes is limited to Keshav's sign-off and the submitted one-word flourish.

**The Five Voices Rule.** Do not swap roles: decorative type is never body copy, and the signature face is never interface chrome.

## Layout

The story is a fixed, single-stage `100svh` experience with safe-area-aware chrome and no page scroll. The opening gate uses a centered neutral portal with edge-to-edge layered clouds. After verification, desktop uses a centered two-column scene grid—Krishna/props on the left and dialogue/actions on the right—with a maximum dialogue width of 520px. At 840px and below it becomes a vertical visual-over-dialogue composition; at 390px or compact heights, art and copy compress again while controls retain usable targets. The layout must remain free of horizontal scroll from 360px through 1440px.

Spacing follows a compact 8–24px rhythm, with generous in-bubble padding and tighter clusters for related controls. The utility bar, eight-step lotus progress, audio control, skip action, and safe-area offsets remain anchored independently of scene content and stay hidden during the suspense and reveal.

**The Connected Character Rule.** Krishna and the speech bubble must read as one conversation: the desktop tail points left toward him; the mobile tail points upward toward him.

**The Central Journey Rule.** All eight scenes replace content inside one stable stage rather than becoming separate pages or stacked sections.

**The Mystery Gate Rule.** Before Dharani is accepted, no Krishna, butterfly, flute, Vrindavan plate, story chrome, birthday copy, sender name, or religious symbol may render visually or accessibly.

## Elevation & Depth

Depth is cinematic rather than card-heavy: full-bleed painted plates, atmosphere gradients, slow parallax, character drop shadows, and floating particles create distance. Dialogue and primary actions receive structural shadows so they feel like warm paper and gilded objects placed above the scene.

### Shadow Vocabulary

- **Dialogue lift** (`0 24px 48px rgba(4, 11, 22, 0.42), 0 4px 0 rgba(138, 97, 20, 0.24)`): Warm paper above the stage.
- **Gold control lift** (`0 12px 26px rgba(2, 9, 20, 0.34), 0 3px 0 #7f5a0d`): Tactile primary action at rest.
- **Character depth** (`drop-shadow(0 16px 24px rgba(3, 10, 20, 0.42))`): Separates the supplied flat artwork from painted scenery.
- **Focus halo** (`0 0 0 3px rgba(233, 165, 181, 0.25)`): Makes active fields visible without breaking the palette.

**The Layered Stage Rule.** Atmosphere, art, particles, character, dialogue, and utility chrome occupy deliberate depth bands; do not add arbitrary floating cards.

## Shapes

The form language pairs jharokha-inspired corners and rotated lotus-progress diamonds with gently rounded modern controls. Dialogue has an asymmetrical paper silhouette and a directional tail. Buttons and inputs use moderate corners, audio uses a pill, and a full circle is reserved for halos, particles, and organic effects.

## Components

### Krishna Avatar

Use the supplied flat raster assets and the approved generated seated turn sheet in `public/assets/creation/`, and never mount them before successful name verification. The opening uses five real illustrated viewpoints rather than rotating, mirroring, stretching, or warping a static character.

### Speech Bubble

- **Shape:** Warm ivory paper with antique-gold outer and inset borders, asymmetric corners, and a responsive directional tail.
- **Behavior:** Words reveal at an authored pace; the whole revealing bubble and the explicit 44px “Tap to reveal” control can reveal the complete line immediately.
- **Type:** Cormorant title, Playfair dialogue, strong gold-brown emphasis.

### Buttons

- **Primary:** Gilded warm gradient, Story Ink text, 52px desktop height, 48px mobile height, subtle lower rim, and arrow motion.
- **Ivory:** Paper-gradient replay/secondary action with a gold border.
- **Choice / Text:** Butterfly choices preserve the gold-versus-dark-ivory distinction; skip/replay text actions retain at least a 44px target.
- **States:** Hover lifts by 2px, active settles by 1px, and keyboard focus uses a 3px Lotus Pink outline with 4px offset.

### Inputs / Fields

The opening ivory 52px field sits inside a dark, silver-bordered wrapper with two small diamond ornaments so it remains thematically neutral; later fields use the gold system. Focus changes the border to Lotus Pink and adds the focus halo. The name error is exact, live, and high-contrast; both the name gate and one-word response retain client-only values.

### Utility Bar

The transparent night-gradient header includes the butterfly brand mark, eight-step lotus progress, and a labeled flute control. It does not render during the cloud gate or Krishna reveal. Audio begins off and only starts after explicit visitor activation. Mobile keeps the 44px audio target and hides only the redundant text label.

### Interactive Garden

Four labeled, pressed-state objects—feather, lotus, flute, and yellow butterfly—form a compact four-column group. Each has a visual icon and programmatic label; activation launches one bounded, replayable performance without replacing the original moonlit Vrindavan plate. Krishna, the Kadamba tree, moon, Yamuna, temples, grass, pond, and reflections remain visible throughout. The feather sends a golden trail across the garden before a detailed six-stage peacock enters and dances on the open grass to Krishna's right. The lotus sends light toward the existing pond, opens a six-stage botanical bloom, awakens 32 staggered field flowers, and gathers a restrained foreground arrangement near Krishna. Flute adds glow, ribbons, reflection, responsive butterflies, and a real local public-domain bansuri recording. Butterfly keeps Krishna visible and releases 72 independently paced butterflies on desktop and 40 on mobile across six wing silhouettes, eight palettes, and multiple depth layers before the original yellow guide returns. The original dialogue line for each object remains unchanged.

Replay and skip/stop controls appear after selection, while Continue remains available at all times. The flute performance has working play, pause, mute, unmute, and replay controls. Playback starts only from an explicit visitor action, uses the locally stored public-domain `bansuri-public-domain.mp3`, prevents overlapping tracks, and stops when leaving the garden.

### Rating

Five 44–54px star buttons form a real radio group. Selection is reflected with `aria-checked` and roving `tabIndex`; Arrow keys wrap, Home selects one, and End selects five. The entire rating scene remains optional.

### Motion

React state controls discrete scene transitions, opening phases, visitor choices, and the garden's single-performance controller. Continuous work stays in CSS transforms, filters, sprite background positioning, or a canvas `requestAnimationFrame` loop backed by refs. After the cloud reveal, the yellow butterfly follows a decelerating 6.8-second approach. Its actual `animationend` contact event—not an unrelated timer—places it on Krishna's shoulder and triggers a brief reaction pause followed by a 6.27-second five-pose seated turn. Dialogue mounts only when the final front-facing pose finishes. `prefers-reduced-motion` preserves the same causal order using a shorter illustrated dissolve. Garden performances use authored 24–30 second timelines, pause-safe timers for the flute visual, discreet return controls, and reduced-motion completion states.

## Do's and Don'ts

### Do:

- **Do** preserve the exact eight-scene sequence, clue-free cloud opening, Dharani-only gate, butterfly branch, optional responses, and Keshav goodbye/replay.
- **Do** preserve local fonts, active-scene asset loading, compositor-friendly transforms, sprite frames, and canvas-based particles.
- **Do** keep every actionable target at least 44px, maintain visible keyboard focus, and test 360–1440px without horizontal scroll.
- **Do** keep all responses in memory only, with no storage, analytics, tracking, network submission, or remote recording.
- **Do** make every flourish serve the story: flute notes for music, petals for garden life, gold bursts for celebration, and butterflies for narrative continuity.

### Don't:

- **Don't** replace, recolor, redraw, or mix styles around the Krishna assets in `public/assets/creation/`.
- **Don't** turn the experience into a generic greeting card, dashboard, multi-page website, or romantic/devotional message.
- **Don't** run per-frame animation through React renders or eagerly preload every scene asset.
- **Don't** force audio, motion, rating, or a written response.
- **Don't** disconnect the speech bubble from Krishna or place long ivory text directly on complex scenery.
- **Don't** leak Krishna, butterflies, flutes, peacock feathers, Vrindavan, birthday information, Kinder Joy, Keshav, religious symbols, or flute audio before successful verification.
