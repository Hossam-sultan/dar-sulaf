# Deploy notes

1. Create the database: `wrangler d1 create dar-sulaf` (or the dashboard), then put its id in the Worker's `DB` binding.
2. Apply the schema and seed: run `migrations/0001_init.sql`, `0002_seed.sql`, `0003_admin.sql` against the database.
3. Upload `worker/worker.js` and `worker/lib/*.js` as modules, with the bindings `DB` (D1) and `SESSION_SECRET` (a long random string).
4. Enable the Worker's `workers.dev` subdomain.

The admin account is the row in `admin_users`; its password hash is `sha256(salt + ":" + password)`.
