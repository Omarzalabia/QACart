import { test as base, expect, request as pwRequest, APIRequestContext } from "@playwright/test";
import { Api } from "../../utils/api";

type TestFixtures = {
  api: Api;
};

type WorkerFixtures = {
  token: string;
  apiContext: APIRequestContext;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // Create a worker-scoped APIRequestContext (NOT the built-in test-scoped "request")
  apiContext: [
    async ({}, use) => {
      const baseUrl = process.env.BASE_URL!;
      const context = await pwRequest.newContext({
        baseURL: baseUrl,
        extraHTTPHeaders: {
          "Content-Type": "application/json",
        },
      });

      await use(context);
      await context.dispose();
    },
    { scope: "worker" },
  ],

  // Worker-scoped token depends only on worker-scoped apiContext ✅
  token: [
    async ({ apiContext }, use) => {
      const email = process.env.EMAIL!;
      const password = process.env.PASSWORD!;

      const res = await apiContext.post("/api/v1/users/login", {
        data: { email, password },
      });

      expect(res.status(), "Login must be 200").toBe(200);

      const body = await res.json();
      expect(body).toHaveProperty("access_token");

      await use(body.access_token as string);
    },
    { scope: "worker" },
  ],

  // Test-scoped api (uses the test-scoped built-in `request` fixture, that's fine)
  api: async ({ request, token }, use) => {
    const baseUrl = process.env.BASE_URL!;
    const api = new Api(request, baseUrl, token);
    await use(api);
  },
});

export { expect };
