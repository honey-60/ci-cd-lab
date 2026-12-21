import { Router } from "express";
import { healthHandler, pingHandler } from "../http/handlers/health.handler.js";

const router = Router();

router.get("/", healthHandler);
router.get("/ping", pingHandler);

export default router;
