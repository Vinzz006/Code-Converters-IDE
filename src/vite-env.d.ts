/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_GEMINI_API_KEY?: string;
  readonly VITE_GEMINI_MODEL?: string;
  readonly VITE_E2B_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
