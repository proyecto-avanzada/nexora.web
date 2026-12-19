export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '',
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '',
} as const
