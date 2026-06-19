# Lisbon's Kitchen Website V6 - Ready Business System

This is the final deployment-ready starter package for Lisbon's Kitchen. It includes the customer website, menu/cart, backend order storage, admin dashboard, Yoco hosted checkout starter, WhatsApp notifications, order tracking, receipts, kitchen slips, backups, business settings, and deployment checks.

## Run locally

```bash
node server.js
```

Open:

- Website: `http://localhost:3000`
- Staff dashboard: `http://localhost:3000/admin.html`
- Order tracking: `http://localhost:3000/track-order.html`
- Health check: `http://localhost:3000/api/health`

## Before going live

Use `production.env.example` to set hosting environment variables. Required live values:

```text
NODE_ENV=production
ADMIN_PASSWORD=strong-private-password
TOKEN_SECRET=long-random-secret-at-least-32-characters
PUBLIC_SITE_URL=https://your-live-domain
```

Then configure optional live integrations:

```text
YOCO_SECRET_KEY=...
YOCO_WEBHOOK_SECRET=...
WHATSAPP_ACCESS_TOKEN=...
WHATSAPP_PHONE_NUMBER_ID=...
SHOP_WHATSAPP_NUMBER=27000000000
```

## V11 finalisation additions

- Blocks public access to backend files, `.env`, and `data/database.json`.
- Adds security headers.
- Adds rate limits for admin login, order creation and checkout creation.
- Adds admin deployment-check endpoint and dashboard tab.
- Adds `production.env.example`.
- Adds `.gitignore`, Dockerfile, `.dockerignore`, `render.yaml`, `robots.txt`, and web manifest.
- Removes the demo database from the deployable package. The database is created automatically on first run.
- Adds go-live checklist and deployment handover documents.

## Important files

- `index.html`, `style.css`, `script.js` - customer website
- `admin.html`, `admin.css`, `admin.js` - staff dashboard
- `server.js` - Node backend
- `default-menu.js` - starter menu
- `track-order.html`, `track-order.js` - customer order tracking
- `payment-success.html`, `payment-cancel.html`, `payment-failed.html` - payment return pages
- `DEPLOY_NOW.txt` - step-by-step deployment instructions
- `GO_LIVE_CHECKLIST.txt` - final checklist
- `SECURITY_NOTES.txt` - security handover notes
- `production.env.example` - environment variables template

## Data storage note

This starter uses `data/database.json`. That is okay for a small shop, demo, or early production stage. For heavier use, multiple branches, or long-term commercial scale, move to PostgreSQL, MySQL, MongoDB, Firebase, or Supabase.

## Payment safety

Customers should pay through Yoco hosted checkout. This website must not collect card details directly. The Yoco webhook should be treated as the proof of payment, not only the browser success page.


## V3 Client Presentation Polish
- Branded dark/rose/gold logo theme.
- Real menu from provided price boards.
- Real food gallery and menu poster section.
- Presentation-ready homepage and client demo note.
- Admin, tracking, kitchen slips, receipts and deployment files kept intact.


## Staff Access

Default staff password for local/demo presentation: `lisbons123`.

If `ADMIN_PASSWORD` is set on hosting, that hosted password overrides the default.

## Staff controls included

- Manage menu names, categories, descriptions, prices and popular items.
- Update business details, phone numbers and address.
- Update opening and closing times.
- Update homepage headline and featured promotion.
- Update featured meal image path.
- Update gallery heading and public ordering notes.
- View and manage orders.
- Print kitchen slips and receipts.
