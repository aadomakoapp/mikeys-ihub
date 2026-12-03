/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** PostHog public project key (phc_…). Unset = analytics off. */
  readonly VITE_POSTHOG_KEY?: string;
}
