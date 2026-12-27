# Grow Wealth Digital

Server-rendered marketing website built with Node.js, Express, semantic HTML,
CSS and vanilla JavaScript. No frontend framework is used.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and configure the optional settings below.
4. Run `npm start` and open <http://localhost:3000>.

## Contact form database

The contact form stores inquiries in Supabase (Bolt Database). Create a project,
run [`db/schema.sql`](db/schema.sql) in its SQL editor, then set `SUPABASE_URL`
and `SUPABASE_SERVICE_ROLE_KEY` in `.env`. The service-role key stays on the
server; RLS is enabled and no public read/insert policies are granted. Until
these settings are present, submissions return a visible setup error rather
than claiming they were saved.

## Updating prices and currency conversions

Plan and add-on INR prices are defined in `server.js` in the `PLANS` and
`ADD_ONS` arrays. Currency conversion rates, symbols, and display rounding are
in the clearly-commented `CURRENCY_CONFIG` object at the top of
`public/site.js`. Prices are always billed in INR; converted figures are
approximate reference values.
