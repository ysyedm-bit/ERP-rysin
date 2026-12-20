# Rysin ERP – Phase 1 Web Frontend

This project is a connected web application, not a standalone static HTML page. The user interface is authored in Next.js/React (TSX), which renders HTML in the browser. This architecture is required because the interface uses authenticated server routes and PostgreSQL-backed records.

## Implemented Phase 1 screens
- Login
- Business overview dashboard (counts and recent audit activity from PostgreSQL)
- Customers & parties
- Items & components
- Suppliers
- Dealers
- Warehouses
- Vehicle models
- Work centres
- Users & access administration

Master-data screens read and create records through authenticated `/api/masters/[type]` endpoints. The dashboard reads persisted records and does not fabricate sales, stock, accounting, or production KPIs.

## Local setup
1. Install Node.js 20 or later.
2. Create a PostgreSQL database (Neon or Supabase are suitable managed options).
3. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
4. Run:

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

5. Open `http://localhost:3000`.

## Vercel deployment
1. Push this project folder to a private GitHub repository.
2. Import the repository in Vercel; use the Next.js framework preset.
3. Add the five environment variables from `.env.example` in Vercel Project Settings → Environment Variables. Use the production database URL and the final Vercel URL for `NEXTAUTH_URL`.
4. Set the Vercel build command to `npm run build`.
5. Before first use, initialise the production database from a trusted local terminal using the production `DATABASE_URL`:

```bash
npx prisma db push
npm run db:seed
```

6. Deploy, sign in with the seeded administrator account, and immediately change the initial password. Do not commit `.env` or expose secrets in browser code.

## Important scope boundary
This is the Phase 1 foundation, not the completed enterprise ERP. Finance, GST, sales orders, purchase orders, inventory ledger, BOM/MRP, production orders, quality, vehicle serial/battery traceability, payroll, and service job cards are not implemented in this release. They must be developed and tested in subsequent phases before operational use.

## Verification note
The source archive was checked for ZIP integrity. A complete production build was not verified in this environment because dependency installation timed out. Run `npm install` and `npm run build` in the deployment environment and resolve any reported issues before production use.
