import express from "express";
import { ping } from "../controllers/keepalive.controller.js";

const router = express.Router();

router.get("/", ping);

export default router;
