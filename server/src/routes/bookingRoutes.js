import { Router } from "express";
import {
  createBooking,
  getMyBookings,
  getOwnerBookings
} from "../controllers/bookingController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", protect, authorize("player"), createBooking);
router.get("/mine", protect, authorize("player"), getMyBookings);
router.get("/owner", protect, authorize("owner"), getOwnerBookings);

export default router;
