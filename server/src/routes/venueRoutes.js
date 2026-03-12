import { Router } from "express";
import {
  approveVenue,
  createVenue,
  deleteVenue,
  getAdminVenues,
  getOwnerVenues,
  getPlatformStats,
  getVenueById,
  getVenueFilters,
  getVenues,
  rejectVenue,
  updateVenue
} from "../controllers/venueController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/stats/platform", getPlatformStats);
router.get("/meta/filters", getVenueFilters);
router.get("/", getVenues);
router.get("/owner/mine", protect, authorize("owner"), getOwnerVenues);
router.get("/admin/manage", protect, authorize("admin"), getAdminVenues);
router.patch("/admin/:id/approve", protect, authorize("admin"), approveVenue);
router.patch("/admin/:id/reject", protect, authorize("admin"), rejectVenue);
router.get("/:id", getVenueById);
router.post("/", protect, authorize("owner"), createVenue);
router.put("/:id", protect, authorize("owner"), updateVenue);
router.delete("/:id", protect, authorize("owner"), deleteVenue);

export default router;
