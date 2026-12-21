import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("GET /api/health", () => {
  it("should return HTTP 200", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
  });

  it("should return success status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.body).toEqual(
      expect.objectContaining({
        status: "success",
        message: "CI/CD Lab API is running",
      })
    );
  });
});
