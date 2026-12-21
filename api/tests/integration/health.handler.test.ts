import { describe, it, expect } from "vitest";
import express from "express";
import request from "supertest";

import healthRoutes from "../../src/routes/health.routes.js";

const app = express();

app.use(express.json());
app.use("/health", healthRoutes);

describe("Health Routes Integration", () => {
  it("GET /health should return 200", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual(
      expect.objectContaining({
        status: "success",
        message: "CI/CD Lab API is running",
        timestamp: expect.any(String),
      })
    );
  });

  it("GET /health/ping should return pong", async () => {
    const response = await request(app).get("/health/ping");

    expect(response.status).toBe(200);

    expect(response.body).toEqual(
      expect.objectContaining({
        status: "success",
        message: "pong",
        timestamp: expect.any(String),
      })
    );
  });

  it("POST /health/ping should return 404", async () => {
    const response = await request(app).post("/health/ping");

    expect(response.status).toBe(404);
  });
});
