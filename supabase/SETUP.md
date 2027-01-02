# Sunshine Solar live chat setup

The customer widget is in index.html. The staff inbox is staff-chat.html. The SQL schema is supabase/chat-schema.sql.

1. In Supabase, open SQL Editor, paste the complete contents of supabase/chat-schema.sql, and run it.
2. In Authentication settings, enable Anonymous Sign-Ins. The customer website uses anonymous authenticated sessions so each visitor can only read their own conversation.
3. Invite staff members under Authentication > Users. Each staff member should accept the invitation and set a password.
4. For each staff user, copy the user UUID from Authentication > Users and run this SQL, replacing the sample values:
   insert into public.chat_staff (user_id, display_name) values ('USER-UUID-HERE', 'Staff name');
5. Visit /staff-chat.html and sign in with an invited staff account.

Keep RLS enabled. Never add a secret/service-role key or database password to website code or GitHub. The publishable key is designed for browser use. Test with two separate customer sessions before launch.