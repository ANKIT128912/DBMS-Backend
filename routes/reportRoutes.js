import express from "express";
import { getFullReport } from "../controllers/reportController.js";

const router = express.Router();

router.get("/", getFullReport);

export default router;