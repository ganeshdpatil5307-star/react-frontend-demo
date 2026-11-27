// Single place that reads environment variables. Components import from here
// instead of touching import.meta.env directly.

const env = import.meta.env

export const config = {
  appTitle: env.VITE_APP_TITLE?.trim() || 'React Frontend Demo',
  appEnv: env.VITE_APP_ENV?.trim() || env.MODE,
  // Optional. The demo runs entirely on local sample data; this value is only
  // displayed so you can see how a backend URL would be wired in.
  apiBaseUrl: env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') || '',
  version: __APP_VERSION__,
} as const
