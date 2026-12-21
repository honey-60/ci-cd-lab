import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../../src/app.js";

describe("Express Application Integration", () => {
  it("should respond to GET /api/health", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);

    expect(response.body.status).toBe("success");
    expect(response.body.message).toBe("CI/CD Lab API is running");
  });

  it("should respond to GET /api/health/ping", async () => {
    const response = await request(app).get("/api/health/ping");

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("pong");
  });

  it("should return 404 for an unknown endpoint", async () => {
    const response = await request(app).get("/api/unknown");

    expect(response.status).toBe(404);
  });
});
