# URL map and reference inventory

Prepared 6 December 2026 for the move of non-Coastory app support and privacy pages from laurenleppert.com to leppertlabs.com. Nothing here has been published.

## New Leppert Labs URLs

| URL | Page |
| --- | --- |
| `https://leppertlabs.com/` | Home: app collection (`#apps`), about (`#about`), contact |
| `https://leppertlabs.com/apps/rooklet/` | Rooklet overview, with `#beta`, `#ios-beta`, `#android-beta` |
| `https://leppertlabs.com/apps/rooklet/support/` | Rooklet support |
| `https://leppertlabs.com/apps/rooklet/privacy/` | Rooklet privacy policy (12 September 2026 text, new contact address) |
| `https://leppertlabs.com/apps/games-for-gramma/` | Games for Gramma overview |
| `https://leppertlabs.com/apps/games-for-gramma/support/` | Games for Gramma support |
| `https://leppertlabs.com/apps/games-for-gramma/privacy/` | Games for Gramma privacy policy (new public copy) |
| `https://leppertlabs.com/support/` | Support index and company contact details |
| `https://leppertlabs.com/privacy/` | Privacy index; website notice at `#website` |

Coastory keeps its own site. Labs links to `https://coastory.app/get`, `/support/`, `/privacy/` and `/` and changes nothing there.

## Old to new

| Old URL | New URL | How |
| --- | --- | --- |
| `laurenleppert.com/apps/rooklet/` | `leppertlabs.com/apps/rooklet/` | Stub page on branch `claude/labs-connection` |
| `laurenleppert.com/apps/rooklet/#ios-beta` | `leppertlabs.com/apps/rooklet/#ios-beta` | Stub keeps the hash when JavaScript runs; without it the meta refresh lands on the page top |
| `laurenleppert.com/apps/rooklet/#android-beta` | `leppertlabs.com/apps/rooklet/#android-beta` | Same |
| `laurenleppert.com/apps/rooklet/support/` | `leppertlabs.com/apps/rooklet/support/` | Stub page |
| `laurenleppert.com/apps/rooklet/privacy/` | `leppertlabs.com/apps/rooklet/privacy/` | Stub page |
| `laurenleppert.com/#apps` | stays, now “Selected projects” | Links out to Labs and coastory.app |
| Games for Gramma in-app `privacy.html` | `leppertlabs.com/apps/games-for-gramma/privacy/` | New public page; the bundled file is unchanged |

GitHub Pages has no server redirects, so each stub is a real page with `rel="canonical"` to its new URL, `noindex`, a `location.replace` script that keeps the hash, a `meta refresh` fallback, and a visible link. The stubs must stay in place for as long as any shipped Rooklet build can open them.

## Links that will need a later update (not changed)

These were left alone on purpose: they live in app source or store consoles.

| Where | Current value | Later value |
| --- | --- | --- |
| `rooklet/lib/rooklet/support_links.dart` (and the `simmering` copy) | `laurenleppert.com/apps/rooklet/privacy/` and `/support/`, `lauren@velocicoder.dev` | Labs URLs, `lauren@leppertlabs.com` |
| `rooklet/android/.../HealthPrivacyActivity.kt` (and `simmering`) | `laurenleppert.com/apps/rooklet/privacy/` | Labs URL |
| `rooklet/test/rooklet/beta_access_test.dart` (and `simmering`) | Expects the old URLs | Update with the source |
| `rooklet/docs/release/beta-2026-09-12/*` (and `simmering`) | Old URLs and email in store copy | Refresh when the listing is next edited |
| Google Play Console, Rooklet listing | Privacy and support URLs on laurenleppert.com | Labs URLs. Play checks this link, so update it soon after Labs is live rather than relying on the stub |
| App Store Connect, Rooklet (TestFlight) | Unknown; check any privacy or support URL fields | Labs URLs |
| `GamesForGramma/app/src/main/assets/privacy.html` | “published as Velocicoder”, `lauren@velocicoder.dev` | Match the Labs policy, or link to it |
| Google Play Console, Games for Gramma | Unknown; check the privacy policy URL field | `leppertlabs.com/apps/games-for-gramma/privacy/` |
| Coastory | coastory.app and `support@coastory.app` | No change planned |

## velocicoder.dev references

At HEAD in `/Users/velocicoder/Repos` (excluding this repo):

- `GamesForGramma/app/src/main/assets/privacy.html`
- `rooklet/lib/rooklet/support_links.dart`, `rooklet/test/rooklet/beta_access_test.dart`, `rooklet/docs/release/beta-2026-09-12/{PRIVACY-POLICY,README,STORE-COPY}.md`
- The same five files in `simmering`, which carries a copy of the Rooklet code
- `laurenleppert` on `main`: `CLAUDE.md`, `README.md`, `src/apps/rooklet/privacy/index.md`, `src/apps/rooklet/rooklet.json`. Branch `claude/labs-connection` removes all four uses.

Also related, not to be changed in this project: the Google Play developer name **Velocicoder** and package IDs such as `com.velocicoder.rooklet`.
