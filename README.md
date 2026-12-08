# AURORA — Restaurant Website & Admin

A full-stack Next.js App Router project for the AURORA restaurant demo. Customer pages, API routes and the private admin dashboard live in one deployable Next.js application and share MongoDB Atlas.

## Requirements
- Node.js 20.9 or newer
- npm
- MongoDB Atlas database and network access configured for your deployment

## 1. Install
```bash
npm install
```

## 2. Configure environment
Copy `.env.example` to `.env.local` and fill in:

- `MONGODB_URI`: MongoDB Atlas connection string, including a database name such as `aurora`.
- `AUTH_SECRET`: a random secret of at least 32 characters. Generate one with `openssl rand -base64 48`.
- `ADMIN_EMAIL`: initial admin email.
- `ADMIN_PASSWORD`: strong initial admin password.
- `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_HOST`, `EMAIL_PORT`: reserved for a future SMTP notification integration. Email notifications are not sent by this version.

Never commit `.env.local` or expose database credentials in `NEXT_PUBLIC_` variables.

## 3. Seed database and create admin
```bash
npm run seed
```
The seed command creates/updates the admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD`, adds the 16 menu items, 15 tables, four categories, restaurant settings and clearly marked demo reviews. It does not create sample customer records or reservations. It is safe to rerun; existing menu entries are updated by name and tables are only inserted when absent.

## 4. Run locally
```bash
npm run dev
```
Open http://localhost:3000. Admin login: http://localhost:3000/admin/login.

## 5. Test production build
```bash
npm run build
```

## 6. GitHub
Create a private or public GitHub repository, then push the project folder. Confirm `.env.local` is ignored and never upload real secrets.

## 7. Deploy to Vercel
1. Import the GitHub repository into Vercel.
2. Use the Next.js framework preset and the default build command `npm run build`.
3. Add `MONGODB_URI`, `AUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in Project Settings → Environment Variables for Production (and Preview/Development if needed).
4. Redeploy after adding or changing environment variables.
5. Run the seed command once from a trusted local environment using the production MongoDB URI, or from a secure deployment workflow. Do not put credentials in source code.
6. Open `/admin/login` and sign in with the configured admin credentials.

## Routes
Customer: `/`, `/menu`, `/about`, `/reservation`, `/contact`, `/gallery`, `/reviews`.
Admin: `/admin/login`, `/admin/dashboard`, `/admin/reservations`, `/admin/customers`, `/admin/menu`, `/admin/categories`, `/admin/tables`, `/admin/reviews`, `/admin/settings`.

## Notes and limitations
- Reservation requests are stored as `Pending`; staff can confirm, reject, cancel or complete them in the admin panel. Customer email delivery is not configured in this version.
- Reservations are checked against two-hour occupancy windows and table capacity. For high-concurrency production booking, add a transactional reservation lock/unique slot strategy and test it against your MongoDB Atlas replica set.
- Contact messages are stored in MongoDB; no email is sent.
- Reviews are moderated by admin before public display.
- Restaurant identity and contact information follow the supplied brief; other restaurant details and sample reviews are demonstration content.
- Food photography uses remote Unsplash image URLs. Replace with licensed restaurant photography for a real launch.
- Admin API routes verify the signed, HTTP-only session cookie server-side. Change the initial admin password by updating `ADMIN_PASSWORD` and rerunning the seed script.

## Capacity note
The supplied table breakdown (5×2 + 5×4 + 3×6 + 2×8) mathematically totals **64 seats**, although the brief states 67. This build preserves every requested table number and individual capacity, so the actual seeded total is 64.
