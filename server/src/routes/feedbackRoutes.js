import { Router } from "express";
import { addFeedback } from "../controllers/feedbackController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", protect, authorize("player"), addFeedback);

export default router;
