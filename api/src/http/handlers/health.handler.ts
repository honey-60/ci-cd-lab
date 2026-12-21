import type { Request, Response } from "express";

export function healthHandler(_req: Request, res: Response) {
  return res.status(200).json({
    status: "success",
    message: "CI/CD Lab API is running",
    timestamp: new Date().toISOString(),
  });
}

export function pingHandler(_req: Request, res: Response) {
  return res.status(200).json({
    status: "success",
    message: "pong",
    timestamp: new Date().toISOString(),
  });
}
