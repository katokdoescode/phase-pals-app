# Name & Identity

**Name (primary): PhasePals**
**Alternates:** CycleMates, MoonCircles, InPhase

**Why “PhasePals”?** It signals friendship and the science-based idea of phases (menstrual, follicular, ovulatory, luteal), not superstition.

**Logo concept:** Two interlocking crescents forming a chat bubble.
**Palette:** Deep aubergine (#5B2E5E), sea-teal (#2DA5A0), sand (#F4E9DA), ink (#0E0E10) for text.
**Type:** Humanist sans for UI (Inter), friendly serif for headers (Fraunces).
**Vibe:** Warm, modern, stigma-free; avoids stereotypical pinks.
**App icon:** Simple crescent-chat mark on aubergine field; works in light/dark.

**Slogan:** *“Find your people, by your cycle.”*npm
(Alt: *“Friendship, in phase.”*)

# One-line pitch

A private, women-only friend-finding app that matches you with nearby peers who share similar menstrual-cycle patterns, symptoms, and goals—so your social life and self-care feel aligned.

# MVP Feature Set (what to ship first)

**Onboarding & data**

* Ultra-short questionnaire: cycle length range, current phase, key symptoms (e.g., cramps, migraines), hormonal goals (TTC, regulation, PCOS/endo support, contraception), life stage (teen, postpartum, perimenopause/menopause).
* Optional import from Apple Health Cycle Tracking / HealthKit (read-only). ([Apple Support][1])

**Matching & discovery**

* Phase-aware matching (today + 2 weeks outlook), weighted by goals/life stage, proximity, interests.
* “Circles” (micro-communities) by topics like “Severe cramps crew,” “Postpartum night-owls,” “Endo warriors,” “Workout by cycle.”
* Event prompts: coffee walks during low-energy days, gym buddies during follicular phase, etc. (education-forward, not medical advice).

**Messaging & safety**

* 1:1 chat + Circle threads with report/block and photo-blur by default.
* Location sharing is opt-in and ephemeral (per event only).
* Verified women-only space (ID or network verification later).

**Privacy by design**

* Pseudonymous accounts by default (first name or alias).
* “Anonymous mode” signup (no email/name; device-bound account) inspired by user demand for privacy in reproductive-health apps. ([Flo][2])
* Clear data boundaries: cycle metrics stay on device unless the user opts in; encrypted at rest/in transit; granular toggles for what is shared in profiles.

**Education, not myth**

* Built-in explainer that menstrual “syncing” isn’t supported by evidence; we match on *similarity and needs*, not alleged synchrony. ([Glamour][3], [Teen Vogue][4], [we are luna app][5])

**Nice-to-have (stretch, still MVP-ish)**

* “Pair with a supporter” code to share a read-only view of your current phase with a friend/partner—mirroring the spirit of Clue Connect / Flo for Partners. ([support.helloclue.com][6], [Flo][7])

# Key Advantages (why this wins)

1. **Purpose-built matching** around cycle phases/symptoms and life stage—something friendship apps and period trackers both miss today. (Friend apps match by interests; trackers rarely do peer matching.) ([Bumble][8], [Peanut - Find Friends and Support][9], [Apple][10])
2. **Privacy-first** posture out of the box (pseudonyms, anonymous mode option, on-device data), directly addressing rising concerns around reproductive-health data. ([Teen Vogue][11], [Flo][2])
3. **Circles as retention engine**—lightweight, supportive micro-communities keyed to real, cyclical needs (e.g., PMS blues circle on day −2).
4. **Platform leverage**—simple HealthKit import eases onboarding for iOS users already tracking cycles. ([Apple Support][1])

# Competitor Landscape (quick take)

**Friend-finding apps**

* **Bumble For Friends (BFF):** massive userbase, launching a revamped BFF app integrating Geneva for communities (Aug 2025). Strong safety infra, but not cycle-aware. Opportunity: we niche down with phase-aware matching + women-only space. ([Business Insider][12], [Bumble][8])
* **Peanut:** women-only, strong for fertility/pregnancy/postpartum & menopause communities; excellent for moms, but not cycle-phase matching for friendship. Potential partner for cross-promotion later. ([Peanut - Find Friends and Support][9], [Google Play][13], [Business Insider][14])
* **Hey! VINA:** once “Tinder for (girl) friends,” publicly signaled shutdown in late 2024—market gap opened for women-first friend apps. ([Instagram][15], [Gofrendly][16])

**Cycle trackers**

* **Flo:** huge reach, cycle & pregnancy tracking; added “Anonymous Mode” and partner-sharing. Doesn’t do peer matching; prior privacy scrutiny across the ecosystem drives user caution—our transparent defaults are a differentiator. ([Flo][17], [Tom's Guide][18])
* **Clue:** science-forward, EU-based; has **Clue Connect** to share your cycle with trusted people. No friend-finding by phase/symptoms. ([Clue][19], [support.helloclue.com][6])
* **Apple Health – Cycle Tracking:** system-level tracking with privacy/ encryption; no social layer, but an easy import source for us. ([Apple Support][1], [Apple][20])
* **Glow / communities:** forum-heavy experience; not specialized for phase-based matching. ([Glow][21])

**What’s missing in the market:** a **women-only, privacy-first** friendship app that uses **cycle-aware context** (phase, symptoms, energy patterns, goals) to match and plan low-friction micro-meetups.

# Target Audience Persona (primary)

**Name:** Anna, 27 — *Urban professional, irregular cramps, wants friends who “get it”*

* **Life:** Moved cities recently; hybrid work; feels her social circle is thin.
* **Cycle profile:** 27–31-day cycles, bad day-1 cramps, mood dips late luteal.
* **Goals:** Find 2–3 nearby women for low-key hangs; swap tips that actually help; gym/walk buddy when energy is up.
* **Jobs-to-be-done:** “Match me with people whose bodies and schedules feel like mine right now” → reduces flakiness & social anxiety.
* **Triggers:** Tired of generic BFF apps; wants a stigma-free, private space.

**Secondary persona:** **Maya, 34** — *TTC soon / learning to track; wants a small circle in the same life stage.* Flo/Apple Health user; values privacy; prefers pseudonym; wants optimistic, practical community. ([Apple Support][1])

# Matching logic (MVP heuristic)

* **Similarity vector:** current phase + (cycle length bucket, symptoms, energy rating), goals (e.g., TTC, symptom mgmt), life stage, proximity, interests.
* **Explainability:** “You matched with Lina because you both are in late follicular this week, get ovulation headaches, and like morning walks.”
* **Day-planner prompts:** surfaces low-effort activities aligned to phase energy (e.g., “stretch & tea” slots vs. “HIIT + brunch”).

# Privacy & Trust Guardrails (from day 1)

* Pseudonymous profiles; **anonymous signup option**; on-device cycle storage with explicit opt-in for any sharing; zero ad trackers; clear data export/delete. (Reference industry demand for anonymous modes and system-level encryption norms.) ([Flo][2], [Apple][20])
* Safety tooling: photo-blur, location minimized, rate-limits, active moderation.
* “My data, my rules” drawer shows precisely what’s stored/shared.

# Go-to-Market (first 90 days)

* **City pilots**: 3–5 hubs with university-adjacent neighborhoods and high iOS penetration.
* **Ambassador circles**: doulas, women’s health physios, cycle-aware trainers.
* **Content**: educational posts debunking period-sync myths (friendly tone), cycle-phase social tips, and stories from early Circles. ([Glamour][3])
* **Partnerships**: indie gyms/yoga studios with “follicular energy” class tags; OB-GYNs and health bloggers.
* **KPIs**: D7 retention, 2+ matches per user in week 1, first in-person meetup within 14 days, Circle participation rate.

# Roadmap (after MVP)

* Android + Google Fit import; calendar overlays; lightweight symptom-advice cards; event RSVPs; verified venues; optional partner/supporter view akin to Clue Connect/Flo Partners. ([support.helloclue.com][6], [Flo][7])
