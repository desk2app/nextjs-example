# desk2app + Next.js example

Send iPhone push notifications that open the right page, and ask for Face ID approval, from a Next.js App Router app.

[desk2app](https://desk2app.com) opens your web app full screen on iPhone and delivers push notifications that deep-link into it. No native app, no APNs certificates, no App Store review for your app.

Full guide: **[Send iPhone push notifications with Next.js](https://desk2app.com/docs/send-with-nextjs)**

**Before you start:** create a free account at [desk2app.digeo.nl](https://desk2app.digeo.nl/signup), add your app's https URL as a portal, verify the domain and create a server key. Install [desk2app](https://apps.apple.com/app/desk2app/id6843775882) on your iPhone.

## Run it

```bash
npm install
cp .env.example .env.local   # add your key
npm run dev
```

Open http://localhost:3000 and click **Connect my phone**, then **Send test notification**.

## What's inside

- `lib/desk2app.ts`: the SDK client (server-only)
- `app/api/*/route.ts`: route handlers for pairing, notifications, approvals and the webhook
- `app/page.tsx`: a test page with three buttons
- `lib/auth.ts`: replace with your own auth

| Endpoint | What it does |
|---|---|
| `POST /api/desk2app/pair` | One-time link and code so the logged-in user can connect their iPhone |
| `POST /api/orders` | Sends a push that opens `/orders/<id>` on your domain |
| `POST /api/quotes/send` | Asks for approval: Approve or Reject with Face ID on the phone |
| `POST /api/desk2app/webhook` | Receives the decision and verifies the `desk2app-signature` header |

## Notes

- The API key is a server secret. Never put it in frontend code or commit it.
- `userId` is your own user id. Use the same id for the pairing link and for notifications.
- `deepLink` must be a path on your verified domain.
- Set the webhook URL in your [dashboard](https://desk2app.digeo.nl/dashboard) under **Approval webhook** and store the secret as `DESK2APP_WEBHOOK_SECRET`. Without a webhook, read the decision with `GET /v1/approvals/<id>`.

## Links

- Step-by-step guide: https://desk2app.com/docs/send-with-nextjs
- Other frameworks: [Next.js](https://desk2app.com/docs/send-with-nextjs) · [Express](https://desk2app.com/docs/send-with-express) · [FastAPI](https://desk2app.com/docs/send-with-fastapi)
- [Quickstart](https://desk2app.com/docs/quickstart) · [MCP server](https://desk2app.com/docs/mcp) · [API reference](https://desk2app.digeo.nl/openapi.json)

MIT licensed. desk2app is made by [DIGEO](https://desk2app.com/about).
