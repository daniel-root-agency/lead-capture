# CRM lead capture test site

A dummy marketing website ("Summit Demo Roofing", a made-up company) for testing how a CRM captures leads from a website:

- **Lead form**: the CRM's own form, placed on this site three ways (JavaScript embed, iframe, shareable link).
- **Lead script**: the CRM's script watching this site's own forms.
- **Tracking snippet**: the CRM's optional tracking script, which remembers where a visitor came from.

Search engines are told not to index it (`robots.txt` and a `noindex` tag).

## Pages

| Page | What it tests |
|---|---|
| `/` Home | Landing page with no form. Arrive here from an "ad", then move to a form page. |
| `/services` | A second page with no form, for longer journeys and second visits. |
| `/form-inline` | CRM form drawn into the page (JavaScript embed). |
| `/form-iframe` | CRM form in an iframe: resizing, and whether tracking reaches the frame. |
| `/form-hosted` | Links that open the CRM's own form page with tracking tags. |
| `/contact` | Site's own contact form, stays on the page after sending. |
| `/quote` | Site's own second form (different id and field names) that redirects instantly. |
| `/checkout` | Site's own form with password and card fields. Made-up values only. |
| `/other-forms` | Newsletter box with no form id, site search, login form. |
| `/thanks` | Where the quote form redirects to. |
| `/test-guide` | The full list of tests with start links. |
| `/setup` | Connect the site to a CRM from the browser. |

## The test panel

A bar at the bottom of every page with three tabs:

- **Sent to CRM**: every request the page sent to the CRM, with the full content and the reply. It survives reloads and redirects.
- **Tracking**: the tags in the address, what the tracking snippet stored, what the lead script stored, and a "Forget me" button.
- **Switches**: turn the tracking snippet and the lead script on or off site-wide, and choose whether links reload the page (like WordPress) or not (like a React site).

## Connect it to a CRM

Four values, from the CRM's Settings → Lead Capture:

| Name | Where to find it |
|---|---|
| `VITE_CRM_ORIGIN` | The CRM's address, no slash at the end. |
| `VITE_CRM_FORM_KEY` | Lead Forms → Install & share → the value in `data-crm-form="…"`. |
| `VITE_CRM_FORM_TOKEN` | Optional. In the iframe code, the value after `id="crm-form-`. |
| `VITE_CRM_SCRIPT_TOKEN` | Lead Scripts → install snippet → the value in `data-token="…"`. |

Either put them in `.env.local` (copy `.env.example`), add them as environment variables on Vercel, or type them on the site's `/setup` page (saved in that browser only).

Use a test form and a test script. The tokens are visible in the page's code, as they are on any site that uses these snippets.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Deploy to Vercel

See the steps in the chat, or in short: push this folder to a GitHub repository, import it at vercel.com (it detects Vite), add the four environment variables, and deploy. `vercel.json` already makes every page address work on refresh.
