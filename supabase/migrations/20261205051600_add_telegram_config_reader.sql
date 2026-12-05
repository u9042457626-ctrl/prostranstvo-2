/*
# Add secure Telegram config reader for edge function

1. New Functions
- `get_telegram_config()` — SECURITY DEFINER SQL function returning the two Telegram
  secrets (bot token and chat id) from the project Vault (`vault.decrypted_secrets`).
  Used exclusively by the `notify-consultation-request` edge function with the
  service role key so notifications can be sent about new consultation requests.
2. Security
- EXECUTE revoked from PUBLIC, anon and authenticated so the secrets can never be
  read through the public API.
- EXECUTE granted to `service_role` only (the edge function's runtime role).
*/

CREATE OR REPLACE FUNCTION public.get_telegram_config()
RETURNS TABLE (secret_name text, secret_value text)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT name, decrypted_secret
  FROM vault.decrypted_secrets
  WHERE name IN ('TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID');
$$;

REVOKE EXECUTE ON FUNCTION public.get_telegram_config() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_telegram_config() TO service_role;
