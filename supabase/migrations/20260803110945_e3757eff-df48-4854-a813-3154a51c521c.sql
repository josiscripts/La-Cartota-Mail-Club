DROP FUNCTION IF EXISTS public.has_active_subscription(UUID, TEXT);

CREATE OR REPLACE FUNCTION public.tengo_suscripcion_activa(check_env TEXT DEFAULT 'sandbox')
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.subscriptions
    WHERE user_id = auth.uid()
      AND environment = check_env
      AND (
        (status IN ('active','trialing','past_due') AND (current_period_end IS NULL OR current_period_end > now()))
        OR (status = 'canceled' AND current_period_end > now())
      )
  );
$$;

REVOKE ALL ON FUNCTION public.tengo_suscripcion_activa(TEXT) FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.tengo_suscripcion_activa(TEXT) TO authenticated;