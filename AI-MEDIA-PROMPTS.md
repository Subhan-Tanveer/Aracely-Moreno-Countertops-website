# AI Media Prompts — Aracely Moreno Countertops

Everything you need to generate cohesive, on-brand photos and video clips for the site.
Three parts: **(1) Global style rules**, **(2) Image prompts per slot**, **(3) Video = starter image + motion prompt**.

Tools that fit this workflow:
- **Images (text→image):** Midjourney, Flux, Google Imagen/Gemini, Ideogram, Leonardo, Adobe Firefly.
- **Video (image→video):** Runway Gen-3/Gen-4, Kling, Luma Dream Machine, Google Veo, Pika, Hailuo/MiniMax. You give it your *starter image* + the *motion prompt*.

Brand palette to keep colors consistent: charcoal `#2A2724`, warm ivory `#F5F1EA`, terracotta `#C86C3A`, warm gold `#C29A5B`.

---

## 1) GLOBAL STYLE — paste onto EVERY image prompt

**Style suffix (append to every image prompt):**
```
— professional architectural and product photography, warm natural daylight with soft directional fill, shallow depth of field, 35mm full-frame look, realistic tactile stone texture with visible depth and light reflection, warm neutral palette of charcoal, warm ivory and terracotta accents, clean and uncluttered, photorealistic, ultra-detailed, natural high dynamic range (no HDR halos), no text, no logos, no watermark
```

**Negative prompt (use wherever the tool supports it):**
```
illustration, 3d render, CGI, video-game look, cartoon, plastic surfaces, oversaturated, neon, warped or wavy countertop edges, melted geometry, distorted straight lines, duplicated objects, cluttered, messy, dirty, text, captions, watermark, logo, lowres, blurry, deformed hands, extra fingers
```

**Golden rules:** countertop is always the hero of the frame · keep it warm and family-friendly (not cold/corporate) · leave darker negative space on one side of hero shots for text · realistic, never "AI-arty."

---

## 2) IMAGE PROMPTS (text → image)

Filenames match where they slot into the site (drop them into `assets/img/`). Suggested aspect ratio + resolution noted.

### A. Page hero backgrounds — 16:9, 2K–4K
Each page gets its own scene so heroes feel distinct.

**`hero-home.jpg` (Home)**
```
A modern, warm luxury kitchen in a Fort Worth family home, centered on a large gleaming granite island with a waterfall edge, subtle natural veining and a polished finish reflecting soft golden morning light. Cream shaker cabinetry, brushed brass hardware, a window pouring warm daylight across the stone, a bowl of lemons and a coffee cup for lived-in warmth. The left third is softly shadowed as negative space for text. No people. [STYLE SUFFIX]
```

**`hero-about.jpg` (About)**
```
Inside a tidy stone fabrication workshop, a craftsman's hands guide a polishing pad across the edge of a granite slab, fine water mist catching the light on the wet polished surface. Warm industrial daylight through high windows, soft dust motes in the air, tools neatly arranged in the background. Focus on skilled hands and stone. [STYLE SUFFIX]
```

**`hero-services.jpg` (Services)**
```
A premium stone slab showroom, tall granite, marble and quartzite slabs standing upright on racks, dramatic warm side-lighting revealing rich veining and color depth, one person in the mid-distance thoughtfully inspecting a slab. Aspirational, gallery-like, spacious. [STYLE SUFFIX]
```

**`hero-gallery.jpg` (Gallery)**
```
Wide editorial photograph of a finished modern kitchen with a Taj Mahal quartzite waterfall island and a full-height book-matched backsplash, warm evening light glowing on the stone, elegant and inviting, crisp straight lines. No people. [STYLE SUFFIX]
```

**`hero-reviews.jpg` (Reviews)** — works on the dark hero
```
Warm close-up of a finished quartz countertop corner in a cozy family kitchen, a single hand resting a ceramic coffee mug on the polished surface, soft window light, homely and reassuring, warm out-of-focus background. Only a hand, no face. [STYLE SUFFIX]
```

**`hero-contact.jpg` (Contact)**
```
An angled overhead shot of granite, marble and quartz sample tiles fanned out on a warm wood table, with a measuring tape and a notebook, warm daylight, an inviting "let's plan your project" feel. No people. [STYLE SUFFIX]
```

### B. Material macros — 1:1, 2K
**`material-granite.jpg`**
```
Extreme macro of a polished granite slab surface — speckled black, charcoal, warm gold and cream mineral crystals, deep natural veining, glossy honed finish reflecting soft studio light, fills the entire frame, tactile depth. [STYLE SUFFIX]
```
**`material-marble.jpg`**
```
Extreme macro of polished white Carrara marble — elegant soft grey veins flowing across bright white stone with subtle warm undertones, glossy reflective finish, luxurious. Fills the frame. [STYLE SUFFIX]
```
**`material-quartz.jpg`**
```
Extreme macro of engineered white quartz — warm-white base with fine sparkling crystalline flecks and subtle grey movement, immaculate polished finish with tiny light glints. Fills the frame. [STYLE SUFFIX]
```
**`material-quartzite.jpg`**
```
Extreme macro of Taj Mahal quartzite — creamy beige base with soft grey-and-gold veining and gentle translucence, luxurious natural movement, polished finish. Fills the frame. [STYLE SUFFIX]
```

### C. Gallery projects — 1:1 (or 4:3), 2K
**`gallery-1.jpg` — Sundance West Kitchen**
```
A bright modern kitchen with a Calacatta quartz island featuring a dramatic waterfall edge and bold grey veining on white, white cabinetry, brushed gold pendant lights, natural daylight. [STYLE SUFFIX]
```
**`gallery-2.jpg` — Ridglea Hills Remodel**
```
A transitional kitchen with Black Pearl granite countertops, dark speckled stone with a subtle shimmer, warm wood cabinetry, undermount sink, warm task lighting. [STYLE SUFFIX]
```
**`gallery-3.jpg` — Arlington Master Bath**
```
An elegant master bathroom double vanity topped with Carrara marble, soft grey veining, twin undermount sinks, matte black faucets, backlit mirror, spa-like calm light. [STYLE SUFFIX]
```
**`gallery-4.jpg` — TCU-Area Waterfall Island**
```
A luxury kitchen island in Taj Mahal quartzite with a waterfall edge, creamy beige stone with gold-grey veining, pendant lighting, warm evening ambiance. [STYLE SUFFIX]
```
**`gallery-5.jpg` — Near Southside Café Bar (commercial)**
```
A stylish small café bar counter topped with leathered black granite, matte textured finish, warm Edison-bulb lighting, bar stools, cozy-industrial atmosphere. [STYLE SUFFIX]
```
**`gallery-6.jpg` — Keller Guest Vanity**
```
A compact guest bathroom vanity in bright white quartz with a seamless integrated sink, minimal and clean, soft daylight. [STYLE SUFFIX]
```
**`gallery-7.jpg` — Fairmount Galley Kitchen**
```
A galley kitchen with marble countertops and a full-height marble backsplash, book-matched veining, white cabinets, brass fixtures, bright airy light. [STYLE SUFFIX]
```
**`gallery-8.jpg` — Alliance Office Reception (commercial)**
```
A modern office reception desk clad in book-matched quartzite with mirrored veining, softly backlit neutral wall, polished professional lighting. [STYLE SUFFIX]
```

### D. Before / After slider — 4:5 portrait, 2K
Generate the **After first**, then feed it back as a reference (img2img / "use as first image") to make the **Before** so the camera angle and framing match — that's what makes the drag reveal convincing.
**`after-kitchen.jpg`**
```
A bright renovated kitchen with a Calacatta quartz waterfall island, white cabinetry, brushed brass hardware, warm daylight, spotless and modern. Portrait framing, straight-on angle. [STYLE SUFFIX]
```
**`before-kitchen.jpg`**
```
The SAME kitchen before renovation: dated worn laminate countertops in dull beige, tired oak cabinets, flat lighting, outdated and cluttered feel — identical camera angle and framing to the after image. Portrait framing. — photorealistic, no text, no watermark
```

### E. Team — READ THIS FIRST ⚠️
For **Aracely** and **Maynor** (real people), use **real photos**, not AI. Presenting an AI face as a specific real person is misleading. Options:
- Best: real headshots dropped into the `.member__photo` slots.
- Or keep the current elegant monogram design.
- For a generic "crew"/atmosphere tile only, this representative, non-identifiable image is fine:
```
Environmental photo of a friendly stone craftsperson in a canvas work apron standing beside a granite slab in a bright workshop, warm genuine smile, hands that show honest work, soft window light, approachable and professional. Portrait 4:5. [STYLE SUFFIX]
```

### F. Extras
**`cta-stone.jpg` (CTA band texture) — 16:9**
```
Abstract extreme close-up of a dark polished granite surface with slow warm light raking across the veining, moody and premium, lots of negative space. [STYLE SUFFIX]
```
**`contact-stone.jpg` (info-card header strip) — 3:1**
```
Macro band of quartzite veining, warm gold and grey movement on cream stone, polished, elegant. [STYLE SUFFIX]
```

---

## 3) VIDEO — starter image + motion prompt

Workflow per clip: **(a)** generate the *starter image* (text→image, 16:9, high-res — it becomes the first frame), **(b)** load it into your image→video tool and paste the *motion prompt*.

**Brand motion rule:** this business is warm and calm — keep camera motion **subtle and slow**. No fast moves, no flashy zooms. Set motion/camera strength LOW.

**Export settings for web:** 1080p (or 720p), **muted**, 4–6 seconds, **seamless loop** (start and end on a similar frame), export **MP4 + WebM**, keep each file **under ~4 MB**, and keep the starter image as the `poster` fallback.

---

### 🎬 Home hero — `hero-home`
**Starter image:** use the `hero-home.jpg` prompt above (keep left third in shadow for text).
**Motion prompt:**
```
Very slow, smooth cinematic push-in toward the granite island. Warm morning light shifts subtly across the polished stone; faint steam rises from the coffee cup; tiny dust motes drift through the sunbeam. No people, nothing else moves. Elegant and calm. 6 seconds, seamless loop. Camera: gentle slow dolly-in, minimal. Keep all countertop edges perfectly straight.
```

### 🎬 About hero — `hero-about`
**Starter image:** `hero-about.jpg` (hands polishing the granite edge).
**Motion prompt:**
```
Close-up: the polishing pad moves slowly and steadily along the wet granite edge; water shimmer and reflections shift on the surface; fine mist drifts in warm light. Hands stay skilled and controlled. 5 seconds, gentle seamless loop. Camera: locked with a slight parallax breath.
```

### 🎬 Services hero — `hero-services`
**Starter image:** `hero-services.jpg` (slab showroom).
**Motion prompt:**
```
Slow lateral tracking shot gliding past tall stone slabs; warm light sweeps across the veining, revealing depth and sparkle as the camera passes. Optional faint water-jet mist in the far background. 6 seconds, smooth dolly-left, seamless. Muted, premium, unhurried.
```

### 🎬 Gallery hero — `hero-gallery`
**Starter image:** `hero-gallery.jpg` (finished quartzite kitchen).
**Motion prompt:**
```
Slow, graceful crane-up and slight tilt that reveals the waterfall island and book-matched backsplash; warm evening light glows and gently intensifies on the stone. 6 seconds. Extremely smooth and luxurious, no people, straight edges preserved.
```

### 🎬 Reviews hero — `hero-reviews`
**Starter image:** `hero-reviews.jpg` (hand + mug on quartz).
**Motion prompt:**
```
A hand gently sets a ceramic coffee mug down on the quartz surface, then rests; soft steam curls upward; warm window light flickers subtly. Cozy and reassuring. 5 seconds, near-static camera with a slight breathing motion. Seamless loop.
```

### 🎬 Contact hero — `hero-contact`
**Starter image:** `hero-contact.jpg` (samples fanned on a table).
**Motion prompt:**
```
A hand slides one stone sample tile into place among the others, then withdraws; a measuring tape and notebook rest nearby; soft daylight. Warm "let's plan your project" feel. 5 seconds, gentle overhead push-in, seamless loop.
```

### 🎬 Reusable ambient loops (optional, for CTA bands / material section)
**Starter image:** `cta-stone.jpg` (dark granite macro).
**Motion prompt:**
```
Extremely slow drift of warm light raking across a dark polished stone surface, subtle sparkle waking up in the crystals as the light passes. Moody, premium, hypnotic, no hard motion. 8 seconds, perfect seamless loop. Ideal as a muted background texture.
```

---

## Where each asset goes on the site
The site currently renders stone **procedurally** (CSS/SVG). To swap in a real photo, replace a
`<div class="stone-surface stone-surface--granite"></div>` with an image, e.g.:
```html
<img src="assets/img/gallery-1.jpg" alt="Calacatta quartz waterfall island — Sundance West kitchen" loading="lazy" />
```
For a hero **video**, the hero background block becomes:
```html
<video class="hero__video" autoplay muted loop playsinline
       poster="assets/img/hero-home.jpg">
  <source src="assets/video/hero-home.webm" type="video/webm" />
  <source src="assets/video/hero-home.mp4" type="video/mp4" />
</video>
```
(Ask and I'll wire the video/image markup + CSS `object-fit: cover` into every hero for you once you have the files.)
