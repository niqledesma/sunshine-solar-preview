-- Allow authorized Sunshine Solar staff to permanently delete a conversation.
-- Deleting a conversation also deletes its messages because of the foreign-key cascade.
grant delete on public.chat_conversations to authenticated;

drop policy if exists "Staff can delete conversations" on public.chat_conversations;
create policy "Staff can delete conversations" on public.chat_conversations
for delete to authenticated
using (public.chat_is_staff());
