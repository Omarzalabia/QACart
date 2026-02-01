import { test, expect } from "@playwright/test";

test("POST /api/v1/users/register creates user and returns access_token", async ({ request }) => {
  const baseUrl = process.env.BASE_URL!;

  // Unique email every run
  const email = `pw_${Date.now()}@mailinator.com`;
  const password = "ChangeMe123!";

  const res = await request.post(`${baseUrl}/api/v1/users/register`, {
    headers: { "Content-Type": "application/json" },
    data: {
      email,
      password,
      firstName: "Omar",
      lastName: "Test",
    },
  });

  expect(res.status()).toBe(201);

  const body = await res.json();
  expect(body).toHaveProperty("access_token");
  expect(body).toHaveProperty("userID");
  expect(body).toHaveProperty("firstName");
});
