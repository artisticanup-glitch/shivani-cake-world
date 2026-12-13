# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Families, students, and party hosts in Motihari, East Champaran, Bihar (especially Chhatauni Colony, Chhatauni Chowk, Station Road, Meena Bazar, Balua Tal, and Chandmari) looking for fresh Birthday Cakes, Marriage Anniversary Cakes, and celebration party cakes at honest prices with quick doorstep delivery.

## Product Purpose

Help local customers in Motihari browse celebration cake styles and weights, customize a cake message/flavour/eggless preference, and place a direct order via WhatsApp or phone call with Mukesh Ji (`+91 85211 66505`) — converting visits into direct bakery orders without checkout friction.

## Positioning

**"होलसेल रेट में खुदरा विक्रेता" (Retail cakes sold at genuine wholesale rates)** paired with **Free Home Delivery** across Motihari and direct personal coordination with owner Mukesh Ji.

## Operating Context

- Bilingual local market in Motihari, Bihar (English and Hindi Devanagari, switchable via `EN | हिं` and persisted across pages).
- Orders are finalized directly over WhatsApp (`wa.me/918521166505`) or phone (`tel:+918521166505`) rather than online card checkout.
- Hosted statically on Cloudflare Pages (`https://shivani-cake-world.pages.dev/`) and versioned on GitHub (`artisticanup-glitch/shivani-cake-world`, `main` branch via `deploy.ps1`).

## Capabilities and Constraints

- Static multipage HTML/CSS/JS site (`index.html`, `menu.html`, `about.html`, `order.html`, `contact.html`) with no backend server or database.
- Cross-page order pre-filling from Home medallions and Menu cards to `order.html` via URL query parameters (`?cake=...&weight=...`).
- 100% Eggless and Classic Sponge options supported across flavours and weights (`500g`, `1 Kg`, `1.5 Kg`, `2 Kg`, `3 Kg+`).
- **Confirmed absences (do not invent):** No fixed rupee menu prices (always display `"Wholesale Rate Quote"` / direct quote on Call or WhatsApp); no verified opening/closing hours; no fabricated customer reviews or star ratings.

## Brand Commitments

- **Shop Name:** Shivani Cake World (`शिवानी केक वर्ल्ड`)
- **Owner / Contact:** Mukesh Ji (`मुकेश जी`) — `+91 85211 66505`
- **Address:** छतौनी कॉलोनी, डॉ. जलालुदीन वाली गली में, वार्ड नं0-19, मोतिहारी, बिहार (*Chhatauni Colony, Dr. Jalaluddin Wali Gali, Ward No. 19, Motihari, Bihar*)
- **Core Card Promises:** Wholesale-rate retail pricing, Free Home Delivery, Birthday & Marriage Anniversary cakes.
- **Confirmed Design Register:** Warm, festive Indian ("Desi") patisserie aesthetic blending Sindoor Maroon, Marigold Gold, Spiced Cinnamon, and Paan Emerald.

## Evidence on Hand

- Original shop visiting card (source of truth for name, owner, phone `8521166505`, wholesale-rate claim, Birthday/Anniversary specialty, Free Home Delivery scooter emblem, and Chhatauni Colony Ward No. 19 address).
- 6 studio cake photographs in `assets/` (`hero-cake.jpg`, `cake-black-forest.jpg`, `cake-chocolate-truffle.jpg`, `cake-anniversary.jpg`, `cake-strawberry-drip.jpg`, `cake-birthday-fruit.jpg`).
- **Absences:** No customer testimonials, real counter photos, or rupee price sheet on hand yet.

## Product Principles

1. **Direct human conversion:** Every cake view leads effortlessly to a pre-filled WhatsApp message or one-tap call to Mukesh Ji.
2. **Honest local pricing:** Emphasize the wholesale-rate retail promise without fabricating rupee figures or fake discounts.
3. **Bilingual clarity:** Keep English and Hindi (Devanagari) equally first-class across every page and interactive flow.
4. **Motihari-first trust:** Ground the experience in Chhatauni Colony landmarks, real delivery zones, and 100% eggless reassurance.

## Accessibility & Inclusion

- Semantic HTML headings, keyboard-accessible controls, WCAG AA color contrast (`>= 4.5:1` body), readable `>= 11px` UI labels, and responsive mobile support with sticky Call/WhatsApp bar.
