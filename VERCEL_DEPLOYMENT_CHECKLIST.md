# Vercel deployment checklist

## Before deployment
- [ ] Create a managed PostgreSQL database (Neon or Supabase).
- [ ] Keep separate Preview and Production databases.
- [ ] Generate a unique `NEXTAUTH_SECRET` (`openssl rand -base64 32`).
- [ ] Set a unique initial administrator email and password in a private environment.
- [ ] Push the project to a private GitHub repository.

## Vercel environment variables
| Variable | Value |
|---|---|
| `DATABASE_URL` | PostgreSQL pooled connection URL (SSL enabled) |
| `NEXTAUTH_URL` | Exact HTTPS production URL |
| `NEXTAUTH_SECRET` | Random secret, not committed to Git |
| `ADMIN_EMAIL` | First administrator email |
| `ADMIN_PASSWORD` | Unique password, 12+ characters |

Set variables for Preview and Production separately. Do not reuse production database credentials in Preview.

## Initialise database
Run from a trusted terminal after exporting the target environment variables:

```bash
npx prisma db push
npm run db:seed
```

This creates the Rysin Motors company, five business units and initial administrator. The seed script will not reset an existing administrator password.

## Deploy
- [ ] Import the private GitHub repository into Vercel.
- [ ] Confirm framework preset is Next.js.
- [ ] Confirm build command is `prisma generate && next build`.
- [ ] Add all environment variables.
- [ ] Deploy and inspect Vercel build/runtime logs.
- [ ] Sign in at `/login`.
- [ ] Verify dashboard and create a test master record.
- [ ] Remove test data and rotate the initial administrator credential before business use.

## Before production use
This initial code release still needs a formal security review, MFA, granular role/permission and branch scoping, user password-change/reset flow, login rate limiting, managed backups/restore testing, object storage and malware scanning, approval workflows, and automated integration/end-to-end tests. Do not treat the initial `ADMIN`/`OWNER`/`USER` role gate as completed enterprise RBAC.
