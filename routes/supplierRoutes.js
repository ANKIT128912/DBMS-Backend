import express from "express";
import {
  getSuppliers,
  addSupplier,
  deleteSupplier
} from "../controllers/supplierController.js";

const router = express.Router();

router.get("/", getSuppliers);
router.post("/", addSupplier);
router.delete("/:id", deleteSupplier);

export default router;