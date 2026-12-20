# Rysin ERP – Phase 1 Vercel application

This is the initial working application foundation for Rysin Motors. It is a Next.js modular monolith designed for deployment to Vercel with managed PostgreSQL (Neon or Supabase).

## Implemented in this release
- Responsive Rysin ERP application shell and sign-in page.
- Credentials authentication with bcrypt password hashes and 8-hour JWT sessions.
- Company-aware database foundation and five configured business units: Manufacturing, Dealership, Custom Vehicles, Spares and Service.
- Administrator bootstrap and user directory/user creation.
- Foundational master-data registers: parties, items, vendors, dealers, warehouses, vehicle models and work centres.
- Company-scoped read/write APIs, input validation, duplicate-code protection and audit entries for logins and creates.
- Foundation dashboard based on persisted database records only.

## Important release boundary
This is Phase 1 foundation code, not the complete 30-module ERP. Fine-grained role/permission administration, branch-level scoping, approval workflow, private object-storage documents, bulk imports, MFA/SSO and full CRUD/version approval are not yet implemented. The initial `ADMIN`, `OWNER`, `USER` roles are a bootstrap-level access gate, not a substitute for the planned granular RBAC. Do not expose the deployment to general users until security review, MFA and permission-scope work are completed. Finance, GST, inventory ledger, BOM/MRP, production execution, payroll and service job cards are intentionally out of scope.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- PostgreSQL 15+ managed database
- Vercel account

## Local setup
1. Extract this ZIP and open the project folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
4. Create the database schema: `npx prisma db push`.
5. Seed the company, business units and first administrator: `npm run db:seed`.
6. Start locally: `npm run dev` and open `http://localhost:3000`.

The seeded admin password is taken from `ADMIN_PASSWORD`. Change it to a unique long password before seeding and do not commit `.env`.

## Deploy to Vercel
1. Create a PostgreSQL database in Neon or Supabase. Use its pooled/runtime connection string for `DATABASE_URL`; use the provider's direct connection string for migration operations if your provider requires it.
2. Push this project to a private GitHub repository.
3. In Vercel, choose **Add New → Project**, import the repository and keep the Next.js preset.
4. Add these Environment Variables for Preview and Production:
   - `DATABASE_URL` – managed PostgreSQL connection string.
   - `NEXTAUTH_URL` – your final HTTPS deployment URL (update after assigning a custom domain if applicable).
   - `NEXTAUTH_SECRET` – generate a strong random secret, e.g. `openssl rand -base64 32`.
   - `ADMIN_EMAIL` – initial administrator email.
   - `ADMIN_PASSWORD` – unique strong initial administrator password.
5. Before first production launch, create the schema and seed the administrator. Easiest controlled first-time path: run `npx prisma db push` and `npm run db:seed` from a trusted local terminal with the production `DATABASE_URL` loaded. Do not put seed credentials in source control.
6. Deploy. Vercel build runs `prisma generate && next build`.
7. Sign in at `/login`. Immediately change the bootstrap password through a secure operational process; password-change UI is not included in this first build.

### Database changes after the initial launch
For this first foundation build, Prisma `db push` is used to initialise the schema. Before multiple environments or production schema evolution, introduce checked-in Prisma migrations (`npx prisma migrate dev --name init`, review the generated migration, then use `npx prisma migrate deploy` in deployment automation). Never run destructive schema changes against production without a verified backup.

## Vercel notes
- The Next.js frontend and API route handlers deploy together as Vercel functions.
- PostgreSQL is an external managed service; Vercel does not host the database itself.
- Use a pooled database URL for serverless runtime to avoid exhausting database connections.
- Configure a separate database for Preview and Production.
- Set the exact production URL in `NEXTAUTH_URL` and use HTTPS.
- Add rate limiting/WAF, MFA, centralised logs and backups before production business use.

## Main routes
- `/login`
- `/dashboard`
- `/admin/users`
- `/masters/parties`
- `/masters/items`
- `/masters/vendors`
- `/masters/dealers`
- `/masters/warehouses`
- `/masters/vehicle-models`
- `/masters/work-centres`

## API routes
- `GET /api/dashboard`
- `GET|POST /api/masters/{type}`
- `GET|POST /api/admin/users`
- `/api/auth/*` (NextAuth)

## Data model
See `prisma/schema.prisma`. Company ownership is present on all core business records. Business units are reporting/operating dimensions and not separate legal entities.
