import { test, expect } from "../fixtures/api-fixture";

test.describe("Tasks API", () => {
  test("GET /api/v1/tasks returns tasks array", async ({ api }) => {
    const res = await api.get("/api/v1/tasks");
    await api.expectOk(res);

    const body = await res.json();
    expect(body).toHaveProperty("tasks");
    expect(Array.isArray(body.tasks)).toBe(true);

    if (body.tasks.length > 0) {
      const t = body.tasks[0];
      expect(t).toHaveProperty("_id");
      expect(t).toHaveProperty("item");
      expect(t).toHaveProperty("isCompleted");
      expect(t).toHaveProperty("userID");
      expect(t).toHaveProperty("createdAt");
      expect(t).toHaveProperty("__v");
    }
  });

  test("POST creates task then DELETE removes it", async ({ api }) => {
    const item = `pw-api-${Date.now()}`;

    // Create
    const createRes = await api.post("/api/v1/tasks", {
      item,
      isCompleted: false,
    });
    expect(createRes.status()).toBe(201);

    const created = await createRes.json();
    expect(created).toHaveProperty("_id");
    expect(created).toMatchObject({ item, isCompleted: false });

    const id = created._id as string;

    // Verify it exists
    const listRes1 = await api.get("/api/v1/tasks");
    await api.expectOk(listRes1);

    const list1 = await listRes1.json();
    expect(list1.tasks.some((t: any) => t._id === id)).toBe(true);

    // Delete
    const delRes = await api.del(`/api/v1/tasks/${id}`);
    expect(delRes.status()).toBe(200);

    const deleted = await delRes.json();
    expect(deleted).toHaveProperty("_id", id);
    expect(deleted).toHaveProperty("item", item);

    // Verify removed
    const listRes2 = await api.get("/api/v1/tasks");
    await api.expectOk(listRes2);

    const list2 = await listRes2.json();
    expect(list2.tasks.some((t: any) => t._id === id)).toBe(false);
  });
});
