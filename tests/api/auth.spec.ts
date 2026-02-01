import { test, expect } from "@playwright/test";

test("POST /api/v1/users/login returns access_token", async ({ request }) => {
  const baseUrl = process.env.BASE_URL!;
  const email = process.env.EMAIL!;
  const password = process.env.PASSWORD!;

  const res = await request.post(`${baseUrl}/api/v1/users/login`, {
    headers: { "Content-Type": "application/json" },
    data: { email, password },
  });

  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body).toHaveProperty("access_token");
  expect(body).toHaveProperty("userID");
  expect(body).toHaveProperty("firstName");
});
