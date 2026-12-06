# URL map and reference inventory

Prepared 6 December 2026. Nothing here has been published.

Rooklet is not on Leppert Labs: Lauren decided on 6 December 2026 not to advertise it. Its overview, support, and privacy pages stay where they are on laurenleppert.com, unchanged, so the links in shipped Rooklet builds and the Play Console keep working with no redirects.

## New Leppert Labs URLs

| URL | Page |
| --- | --- |
| `https://leppertlabs.com/` | Home: app collection (`#apps`), about (`#about`), contact |
| `https://leppertlabs.com/apps/games-for-gramma/` | Games for Gramma overview |
| `https://leppertlabs.com/apps/games-for-gramma/support/` | Games for Gramma support |
| `https://leppertlabs.com/apps/games-for-gramma/privacy/` | Games for Gramma privacy policy (new public copy) |
| `https://leppertlabs.com/support/` | Support index and company contact details |
| `https://leppertlabs.com/privacy/` | Privacy index; website notice at `#website` |

Coastory keeps its own site. Labs links to `https://coastory.app/get`, `/support/`, `/privacy/` and `/` and changes nothing there.

## Old to new

| Old URL | New URL | How |
| --- | --- | --- |
| `laurenleppert.com/apps/rooklet/`, `/support/`, `/privacy/` | No move | Unchanged pages on laurenleppert.com, no longer linked from its homepage |
| `laurenleppert.com/#apps` | stays, now “What I build” | Coastory plus a pointer to Leppert Labs |
| Games for Gramma in-app `privacy.html` | `leppertlabs.com/apps/games-for-gramma/privacy/` | New public page; the bundled file is unchanged |

No redirects are needed for this release.

## Links that will need a later update (not changed)

These were left alone on purpose: they live in app source or store consoles. Rooklet’s in-app and store links point at laurenleppert.com pages that are not moving, so they need nothing.

| Where | Current value | Later value |
| --- | --- | --- |
| `GamesForGramma/app/src/main/assets/privacy.html` | “published as Velocicoder”, `lauren@velocicoder.dev` | Match the Labs policy, or link to it |
| Google Play Console, Games for Gramma | Unknown; check the privacy policy URL field | `leppertlabs.com/apps/games-for-gramma/privacy/` |
| Coastory | coastory.app and `support@coastory.app` | No change planned |

## velocicoder.dev references

At HEAD in `/Users/velocicoder/Repos` (excluding this repo):

- `GamesForGramma/app/src/main/assets/privacy.html`
- `rooklet/lib/rooklet/support_links.dart`, `rooklet/test/rooklet/beta_access_test.dart`, `rooklet/docs/release/beta-2026-09-12/{PRIVACY-POLICY,README,STORE-COPY}.md`
- The same five files in `simmering`, which carries a copy of the Rooklet code
- `laurenleppert`: `CLAUDE.md`, `README.md`, `src/apps/rooklet/privacy/index.md`, `src/apps/rooklet/rooklet.json`. The Rooklet pages keep `lauren@velocicoder.dev` because they are staying as they are; change it only if you want Rooklet contact to move.

Also related, not to be changed in this project: the Google Play developer name **Velocicoder** and package IDs such as `com.velocicoder.rooklet`.
