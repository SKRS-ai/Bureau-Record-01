/* =====================================================================
   AI-IPVB — platform client configuration
   ---------------------------------------------------------------------
   Loaded by login.html, register.html and inventory.html before their
   auth scripts. Mirrors the shared-config pattern used by the other
   Solomon Kin platform sites (e.g. Cast AI Stars' assets/cas-config.js).

   SUPABASE_ANON_KEY is the solomon-kin-platform project's ANON /
   publishable key. That key is designed to be public: it ships in every
   browser, and all data access behind it is governed by the platform's
   row-level security (supabase/migrations 0004 + 0009 + 0011 in the
   solomon-kin-platform repo — unified customers / accounts).
   NEVER put a service_role key in this file — service_role bypasses
   RLS and belongs only in server-side secrets.

   Source of this key: the platform project's own published client
   config (castaistars-site/assets/cas-config.js), project
   "solomon-kin-platform" (ref vdppesvpnhoqxfjniplf) → Supabase
   dashboard → Project Settings → API → anon public.
   ===================================================================== */
window.AIIPVB_CONFIG = {
  SUPABASE_URL: "https://vdppesvpnhoqxfjniplf.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkcHBlc3ZwbmhvcXhmam5pcGxmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0MDYzODksImV4cCI6MjExMzk4MjM4OX0.Y991fJiBb8MqFxUVAiCTG-iS_AEkRZOoEG62BBVDKqU",

  /* This site's domain identity. Passed as app_domain in the sign-up
     user metadata so the platform's confirmation-email system brands
     the confirmation email for aiipvb.com. */
  APP_DOMAIN: "aiipvb.com"
};
