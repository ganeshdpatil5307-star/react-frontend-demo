/// <reference types="vite/client" />

// Typed environment variables. Only variables prefixed with VITE_ are exposed
// to the browser bundle, and they are embedded at BUILD time (not runtime).
interface ImportMetaEnv {
  readonly VITE_APP_TITLE?: string
  readonly VITE_APP_ENV?: string
  readonly VITE_API_BASE_URL?: string
  readonly VITE_BASE_PATH?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Injected by vite.config.ts from package.json "version".
declare const __APP_VERSION__: string
