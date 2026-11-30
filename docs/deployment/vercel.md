# Vercel deployment — afristemglobal.org

Live deployment record for the AFRISTEM Global website.

## Project

| | |
|---|---|
| Vercel team | `STEM` (`stem-c67d`) |
| Project | `afristem-global-website` (`prj_PWCKB6jm2A65Kludnuht687Ix9cJ`) |
| Git repo | `kr8digitals/afristem-global-website` · production branch `main` |
| Framework preset | Next.js (build: `npm run build`, prebuild generates the image manifest) |
| Region | `lhr1` (London, from `vercel.json`) |

## Direct links

| What | URL |
|---|---|
| **Production URL (works now)** | https://afristem-global-website-pi.vercel.app |
| Project overview | https://vercel.com/stem-c67d/afristem-global-website |
| Project → Domains (shows the pending TXT + **Verify** button) | https://vercel.com/stem-c67d/afristem-global-website/domains |
| Team → Domains | https://vercel.com/stem-c67d/domains |
| Deployment inspector | https://vercel.com/stem-c67d/afristem-global-website/uVEEjzbPJ6YJ4giQiJ8rsJHSBa3u |

## Custom domains

Both domains are attached to the project and awaiting **ownership verification**:

| Domain | Behaviour | Status |
|---|---|---|
| `afristemglobal.org` | serves the site | pending verification |
| `www.afristemglobal.org` | 308 redirect → `afristemglobal.org` | pending verification |

`afristemglobal.org` already exists on Vercel (its nameservers are
`ns1/ns2.vercel-dns.com`) under a **different Vercel account / project**, which is
why Vercel asks for a DNS TXT record before it will move the domain here.

### Proof-of-ownership records to add

Add these as **TXT** records at the host `_vercel.afristemglobal.org`. Multiple TXT
values on the same host are fine — add both:

```
_vercel.afristemglobal.org   TXT   vc-domain-verify=afristemglobal.org,3561b34b2b6c73f112ab
_vercel.afristemglobal.org   TXT   vc-domain-verify=www.afristemglobal.org,e252e4f1ba042064dc48
```

Where to add them:

- **The Vercel account that owns the DNS zone** (this is the account holding the old
  site): open that team → **Domains → afristemglobal.org → DNS Records**, add the two
  TXT records. Since the zone is on Vercel nameservers, records can only be edited from
  inside that account — not at the registrar.
- Then press **Verify** on
  https://vercel.com/stem-c67d/afristem-global-website/domains — verification is
  re-checked automatically every few hours as well.

Once verified, Vercel issues the certificate for both hostnames automatically and the
apex starts serving this project.

> Note: a Vercel domain cannot be "claimed" from another account without that TXT
> record, and the record can only be created by whoever can edit the zone. If the old
> account is unreachable, the fallback is to change the nameservers at the registrar
> to `ns1.vercel-dns.com` / `ns2.vercel-dns.com` after adding the domain to this team.

## Environment variables set

| Key | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://afristemglobal.org` — canonical URL for metadata + sitemap |
| `ADMIN_SECRET` | signs `/admin` session cookies (16+ chars, generated) |
| `CONTACT_TO_EMAIL` | `contact@afristemglobal.com` |
| `MAIL_FROM` | `AFRISTEM Website <no-reply@afristemglobal.org>` |

Still missing (site runs without them, but forms/admin need them):

- `SUPABASE_URL` + `SUPABASE_SECRET_KEY` — the database (see `docs/database/`)
- `RESEND_API_KEY` — outbound email from the contact / registration forms
- `ADMIN_PASSWORD` — optional first-run password override

## Notes

- The GitHub repo was connected through the Vercel API, so the automatic
  "deploy on push" webhook may not be installed. Check **Project → Settings → Git**;
  if the repo is not listed there, connect it once and pushes to `main` will deploy.
- Deployment `dpl_uVEEjzbPJ6YJ4giQiJ8rsJHSBa3u` (commit `4a5eeaf`) is READY and
  promoted to production.
