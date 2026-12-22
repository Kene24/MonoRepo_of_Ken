const request = require("supertest");
const app = require("../app");

describe("Health check", () => {
  test("GET /health returns status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
    //aaaaaa;
  });
});

describe("Items API", () => {
  test("GET /api/items returns a list", async () => {
    const res = await request(app).get("/api/items");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(3);
  });

  test("POST /api/items creates an item", async () => {
    const res = await request(app)
      .post("/api/items")
      .send({ name: "Write tests" });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe("Write tests");
  });

  test("POST /api/items without name returns 400", async () => {
    const res = await request(app).post("/api/items").send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});