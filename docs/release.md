# Release steps

Status (2026-12-06): step 1 done (repo pushed, Pages deploying from Actions) and the custom domain is set in the repository. Waiting on the DNS records in step 2, then HTTPS, verification and the personal-site merge. Leppert Labs goes live first; the personal-site branch merges only after every Labs URL it points to has been checked.

## 1. Publish Leppert Labs

1. Create a public GitHub repository `laurenleppert/leppertlabs` and push `main` (which will contain `claude/first-release` once it is merged).
2. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**. The included workflow `.github/workflows/static.yml` builds and deploys on each push to `main`.
3. Confirm the Actions run passes and the site loads at `https://laurenleppert.github.io/leppertlabs/`. Styles and links will look broken at this path because the site expects the root of a domain; that is expected.
4. Recommended before DNS: in your GitHub account settings, **Pages → Add a domain**, add `leppertlabs.com`, and create the TXT record GitHub shows (`_github-pages-challenge-laurenleppert`). This stops anyone else claiming the domain on GitHub.

## 2. DNS at the current host (businessidentity.llc)

Only add or replace the web records. **Leave MX, SPF (`v=spf1 a mx include:spf.postal.businessidentity.llc ~all`), DMARC, any DKIM record, and anything else mail-related exactly as they are.** Take a screenshot or export of the zone first.

| Name | Type | Value |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `@` | AAAA | `2606:50c0:8000::153` |
| `@` | AAAA | `2606:50c0:8001::153` |
| `@` | AAAA | `2606:50c0:8002::153` |
| `@` | AAAA | `2606:50c0:8003::153` |
| `www` | CNAME | `laurenleppert.github.io` (replaces the current `www` A record, `66.223.49.89`) |

The apex has no A record today, so adding these does not replace anything. The `a` mechanism in SPF will start to match GitHub's addresses; that is harmless for mail but you may want to drop `a` from SPF later if nothing sends from the web host. Do not change it as part of this release.

## 3. Turn on the domain

1. In the repository's **Pages** settings, set the custom domain to `leppertlabs.com` (the `CNAME` file already says so).
2. Wait for the DNS check to pass, then tick **Enforce HTTPS** once the certificate is issued (it can take up to an hour).

## 4. Verify Labs before touching the personal site

Check each of these over HTTPS, on a phone and a computer:

- `https://leppertlabs.com/` and `https://www.leppertlabs.com/` (should land on the apex)
- `/apps/games-for-gramma/` and its `support/` and `privacy/`
- `/support/`, `/privacy/`, `/privacy/#website`, a made-up path for the 404 page
- The Coastory links (`coastory.app/get`, support, privacy) and the link to laurenleppert.com
- Send a test email to `lauren@leppertlabs.com` from another account, and confirm mail to the domain still arrives (MX untouched)

## 5. Merge the personal-site branch

1. In `/Users/velocicoder/Repos/laurenleppert`, review and merge `claude/labs-connection` into `main`, then push. The existing workflow publishes it.
2. Check that the homepage links to Leppert Labs and Coastory resolve, and that `/apps/rooklet/`, `/apps/rooklet/support/` and `/apps/rooklet/privacy/` still load as before.

## Later: website ownership for the Google Play organization conversion

Not done, and not part of this project. When you convert the Play developer account to Leppert Labs LLC, Google asks for a website you own, verified through Google Search Console:

1. Sign in to Search Console with the Google account that owns the Play developer account (or add that account as an owner afterwards).
2. Add a **Domain** property for `leppertlabs.com`. Search Console gives you a `google-site-verification=...` TXT record.
3. Add that TXT record at the DNS host alongside the existing records (it does not affect mail), then press **Verify**.
4. Keep the TXT record in place permanently; removing it un-verifies the property.
5. In the Play Console conversion flow, give `https://leppertlabs.com` as the website. Google's current requirements may differ from this outline, so read the Play Console help page at the time.

## After the Play account converts to Leppert Labs LLC

Games for Gramma launches on Lauren’s personal Google Play account, as Coastory is today, so the app privacy policies name Lauren Leppert for now. Shortly after launch Lauren plans to convert to a commercial Play account under Leppert Labs LLC. When that happens:

1. Change `src/apps/games-for-gramma/privacy/index.md` to say the app is provided by Leppert Labs LLC, and drop the “listed under the developer name Velocicoder” line once the store listing shows the new name.
2. Update the developer-name note on `/support/` to match the store.
3. Update Gramma’s in-app `privacy.html` in its own repo (separate task; see `docs/url-map.md`).
4. Coastory’s policy lives on coastory.app and is changed only with Lauren’s separate say-so.
