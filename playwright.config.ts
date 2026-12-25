import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  timeout: 90000,
  workers: 2,
  use: {
    baseURL: "http://127.0.0.1:3040",
    channel: process.env.PW_CHANNEL || "chrome",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3040",
    url: "http://127.0.0.1:3040",
    reuseExistingServer: true,
  },
});
