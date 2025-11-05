import { createSuperdevClient } from "@superdevhq/client";

export const superdevClient = createSuperdevClient({
  appId: import.meta.env.VITE_APP_ID || "demo-app-id",
  requiresAuth: false,
  baseUrl: import.meta.env.VITE_SUPERDEV_BASE_URL || "https://api.superdev.com",
  loginUrl: `${import.meta.env.VITE_SUPERDEV_BASE_URL || "https://api.superdev.com"}/auth/app-login?app_id=${
    import.meta.env.VITE_APP_ID || "demo-app-id"
  }`,
});
