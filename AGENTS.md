<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Brand logo lives in src/components/brand/Logo.tsx (SVG using theme tokens); favicons/app icons in public/ are rendered from public/favicon.svg — keeps the brand in one place.
- Admin area uses a server-validated shared-code gate plus a 6-digit emailed code (hashed in the encrypted session, 10-min expiry, 5 tries) and encrypted HttpOnly session; every read and mutation verifies the gate before privileged access, and signup never grants admin privileges. Public page content uses a publishable-key server function — keeps private records off public clients.
- Sitemap is router-derived (src/lib/sitemap.ts + src/routes/sitemap[.]xml.ts); every route must set staticData.sitemap — keeps search listings in sync with pages.
- src/design/ holds the uploaded style reference (tokens.json, variables.css, theme_1.css, style-reference.md) as source material only; live tokens are in src/styles.css and DESIGN.md — keeps one source of truth for the running site.
- Public marketing pages share SiteShell (header/footer), pageHead() and breadcrumb() from src/components/site/shared.tsx and reusable sections from sections.tsx — each section page is its own route so it gets its own SEO head and sitemap entry.
- The SiteShell wrapper clips horizontal overflow with overflow-x-clip, never overflow-x-hidden — a hidden/auto overflow on that ancestor turns it into a scroll container and silently breaks position: sticky (e.g. the pinned contact column).
- The homepage uses a concise overview and selected demos rather than repeating the full feature catalogue; detailed coverage stays on the dedicated pages to keep the enquiry journey focused.
- Homepage customer proof lives in TrustedByStrip with project-owned CDN asset pointers; customer marks retain their original colours and never replace PracticeMD's favicon.
- Admin dashboard sections live in src/components/admin/ and share one cached admin-data query; enquiry filtering, counts and CSV export are pure helpers in src/lib/admin-insights.ts — keeps the route thin and the rules testable.

- Demo report imports use shared synthetic fixtures and a client-only one-second simulation; no file picker or upload endpoint is exposed — keeps marketing demos separate from real clinical data handling.
- Import-workflow FAQs are composed identically into public FAQ views and their structured data — keeps visible answers and search metadata consistent without changing admin-managed content.
- Admin Mail (src/components/admin/mail/) uses Resend via the connector gateway; all Resend calls live in src/lib/mail.server.ts and every mail server function calls requireAdmin() first — keeps the inbox behind the admin gate.
- Mail tables (mail_*) and the mail-attachments bucket have RLS on with no policies and only service_role grants — mail is never readable from browser clients.
- Inbound mail and delivery events arrive at /api/public/resend-webhook, verified with the Svix signature against the signing secret stored in mail_settings (written by "Turn on incoming mail") — no manual secret copy needed.
- Email HTML is shown only via EmailFrame (DOMPurify + sandboxed iframe without scripts + CSP blocking remote images until allowed) — never render email HTML directly in the admin page.
- Bin purge (30 days) and snooze wake-up run lazily when the mailbox loads, and Follow-up is a date query — no cron job, so no scheduled compute for a single-admin inbox.
- Send later uses Resend's own scheduled_at (max 30 days, cancel via /emails/{id}/cancel) instead of an app cron; a scheduled message has status "scheduled" and doesn't count as sent until the email.sent webhook arrives.
- Mail threads link to contact enquiries via mail_threads.enquiry_id (auto-linked by matching email on send/receive); sending a linked email marks a "new" enquiry as replied.
- All outgoing email HTML goes through brandEmail() in src/lib/email-brand.ts (logo PNG asset, inline styles, 600px card); sendMail wraps unbranded bodies at send time — one brand layout for every email.
- Public submissions (contact form, chat hand-off) save the enquiry only and never send email or write mail_* rows, because the address is unverified; the team replies by hand from Mail — stops the site being used to email strangers in the brand's name.
- Legal-page contents links derive from the rendered policy sections in LegalPage, without rewriting policy text — navigation and headings remain aligned as policies change.
- Shared marketing sections use the heading-level prop to distinguish full-page layouts from homepage previews — page-specific controls do not expand the curated homepage.
- Admin sessions carry a fingerprint of the shared access code and gateOpen() compares it on every request — changing the code signs everyone out without a session store.
- Mail attachments are downloaded only through /api/mail-attachment/$id, which re-checks the admin session and streams the file as a forced download; never hand out storage signed URLs or provider download links.
- Outgoing attachment types come from the ATTACHMENT_TYPES allowlist in mail-utils and the content type is derived from the file extension — the browser's claimed type is never stored.
- Any HTML placed into the composer editor is passed through DOMPurify first (drafts are shared between admins).
- The chat assistant only answers conversations tied to a saved enquiry (startChat creates it; isChatUnlocked in src/lib/chat-gate.ts is checked inside sendChatMessage before any AI call), and a later request for contact updates that enquiry instead of adding one — every AI reply maps to a named lead and the widget form is never the only gate.
- Model instructions come only from chat-instructions.ts and a fixed server-owned contact flag; visitor names and practice details stay out of model instructions — prevents lead fields from overriding business guidance.
