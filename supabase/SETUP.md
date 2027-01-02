# Sunshine Solar live chat setup

## Current implementation
- Customer widget: `index.html`
- Staff inbox: `staff-chat.html`
- Initial database schema: `supabase/chat-schema.sql`
- Message activity timestamp migration: `supabase/chat-activity-migration.sql`

## Supabase setup
1. Run `supabase/chat-schema.sql` in SQL Editor.
2. Enable Authentication > Sign In / Providers > Anonymous Sign-Ins.
3. Run `supabase/chat-activity-migration.sql` in SQL Editor. This updates inbox ordering whenever a new message arrives.
4. Do not enable public staff registration. Staff accounts should be invited individually after the site is tested.
5. For each invited staff user, copy the user UUID from Authentication > Users and run:
   `insert into public.chat_staff (user_id, display_name) values ('USER-UUID-HERE', 'Staff name');`
6. Staff sign in at `/staff-chat.html`.

## CAPTCHA
Cloudflare Turnstile is integrated into both the customer chat's anonymous sign-in flow (`index.html`) and the staff inbox's email/password sign-in flow (`staff-chat.html`). Both pass the widget token to Supabase as `options.captchaToken`. Supabase CAPTCHA protects sign-in, sign-up, and password-reset flows, so every authentication form used by this site must provide a token. Do not enable CAPTCHA until these matching frontend changes are deployed and tested together. Never commit the Turnstile secret key. The site key is public; the secret key must only be entered into Supabase's protected CAPTCHA settings.

**Deployment warning:** The Turnstile frontend updates are on the `reusable-business-template` draft branch, not `main`. If CAPTCHA is enabled in Supabase before the matching frontend is live, customer chat and staff sign-in on the live site may fail.

## Security
- Keep Row Level Security enabled.
- Never put a Supabase secret/service-role key or database password in website code or GitHub.
- The browser uses only the Supabase publishable key.
- Test with separate customer and staff sessions before launch.
- Confirm the business owner approves the displayed phone number and service areas.
- Add the official business email and verified catalogue before launch.
