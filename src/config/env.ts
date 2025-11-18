export const env = {
  app: {
    title: import.meta.env.VITE_APP_TITLE || "Vite React Template",
    version: import.meta.env.VITE_APP_VERSION || "0.0.0",
  },
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
    timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || "10000", 10),
  },
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === "true",
    debug: import.meta.env.VITE_ENABLE_DEBUG === "true",
  },
} as const;
