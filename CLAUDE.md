# leppertlabs.com

Eleventy 2 + Nunjucks → GitHub Pages, custom domain via `CNAME`. See README for commands and layout, `docs/release.md` for publishing, `docs/url-map.md` for the move from laurenleppert.com.

## What this site is

- **Leppert Labs** is the customer-facing brand; **Leppert Labs LLC** is the legal name (an Ohio LLC). It is one person, Lauren Leppert. Never invent a team.
- It markets **only Lauren’s own apps and games**. No freelance, QA consulting, client development, agency positioning, availability banners, or hire-me copy. Do not mention employer-related reasons for the company.
- The Apple and Google store accounts have **not** been converted to the company. The App Store lists Lauren Leppert; Google Play lists Velocicoder. Do not imply otherwise.
- Policies say the apps are “made by Lauren Leppert, the developer behind Leppert Labs”. Lauren decided on 6 December 2026: Games for Gramma launches on her personal Play account (like Coastory today), so the app policies keep naming Lauren Leppert for now. When she converts the Play account to a commercial account under Leppert Labs LLC, switch the app policies to name Leppert Labs LLC (see docs/release.md).

## Products (as of 6 December 2026)

- **Coastory**: released on iOS and Android. Link to `https://coastory.app/get` and its existing support and policy pages. Do not edit coastory.app, change its contact arrangements (`support@coastory.app`), or announce Coastory Gold, prices, or dates.
- **Rooklet** is deliberately **not** on this site (Lauren, 6 December 2026: unlikely to be released). Its pages stay on laurenleppert.com. Do not add it back without asking.
- **Gramberry** (first Games for Gramma, then Games for Grandma; its pages keep the `games-for-gramma` address, which the store listings link to): present it modestly; Coastory is the flagship. Free, no ads or in-app purchases, Android 8.0+, publicly released on Google Play (Lauren, 24 December 2026).
- Other projects are under wraps until Lauren says they are ready. Do not announce them. No invented ratings, download counts, testimonials, awards, or features.

## Contact details

- Email `lauren@leppertlabs.com` is the main contact for every non-Coastory app.
- Phone `+1 513-440-9909`: a company line. Do not promise staffed support or response times.
- Correspondence address (registered-agent address, not an office): Leppert Labs LLC, 6545 Market Ave. North, STE 100, Canton, OH 44721, USA. No office hours, directions, maps, or storefront imagery.
- Never publish a home address, personal phone, tax identifiers, or verification documents.

## Writing and design rules

- No em dashes in public copy, titles, or metadata. No placeholder copy, fake store badges, empty buttons, or unverified links.
- Electric purple (`#6b21e8`), Fredoka for display, Atkinson Hyperlegible Next for text. No yellow, no Comic Sans, no grid of interchangeable gradient cards.
- Keep the site free of JavaScript, cookies, analytics, and third-party requests. If that changes, update the website notice at `/privacy/#website` in the same change.
- Every page must pass `npm run check`. Check phone and desktop widths in light and dark, keyboard focus, and reduced motion before handing off.

## Workflow

- Do not push, publish, or change DNS without Lauren’s explicit go-ahead. Pushing to `main` deploys.
- Leave email DNS (MX, SPF, DKIM, DMARC) untouched.

## Homepage tone (6 December 2026)

Lauren chose a "quiet storefront": products for general consumers, made in her own time, with a little first-person voice. Keep it modest and lean. Nothing may suggest the studio is for hire, a team, or connected to her day job. Coastory is the featured row; Gramberry is a compact card. Lauren rejected the purple grid hero and any self-introduction or justification on the homepage: it opens straight on an “Apps and games” shelf. There is no About section; the footer line is enough. Under the “Apps and games” heading sits one short, warm origin note (roller coasters became Coastory, a Christmas present for Gramma, more to come); Lauren asked for it on 6 December 2026. Keep it brief and about the apps, not a self-introduction.
- Spelling: the app is **Gramberry**. Its first name was Games for Gramma (that is how Lauren's grandmother spells it). Everywhere else, write **grandma**.

## Phone number
The business phone is hidden (`showPhone: false` in `src/_data/site.json`) until Lauren has tested calls to it. Flip it to `true` to show it on /support/ again.
