// Fails loudly when a required server variable is missing. Call from server code only.
const REQUIRED_SERVER = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "ANTHROPIC_API_KEY",
  "GOOGLE_PLACES_API_KEY",
  "CRON_SECRET",
] as const;

export function requireServerEnv<K extends (typeof REQUIRED_SERVER)[number]>(key: K): string {
  const v = process.env[key];
  if (!v) throw new Error(`Missing required environment variable: ${key}`);
  return v;
}

export function assertServerEnv(): void {
  const missing = REQUIRED_SERVER.filter((k) => !process.env[k]);
  if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
}
