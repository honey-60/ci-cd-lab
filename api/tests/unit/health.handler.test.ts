import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Request, Response } from "express";

import { healthHandler, pingHandler } from "../../src/http/handlers/health.handler.js";

describe("Health HTTP Handlers", () => {
  let req: Request;
  let res: Response;

  beforeEach(() => {
    req = {} as Request;

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    } as unknown as Response;
  });

  it("should return API health status", () => {
    healthHandler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "success",
        message: "CI/CD Lab API is running",
        timestamp: expect.any(String),
      })
    );
  });

  it("should return pong response", () => {
    pingHandler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "success",
        message: "pong",
        timestamp: expect.any(String),
      })
    );
  });
});
