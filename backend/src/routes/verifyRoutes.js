import { Router } from "express";
import { handleVerify } from "../controllers/verifyController.js";

const router = Router();

router.post("/verify", handleVerify)

export default router