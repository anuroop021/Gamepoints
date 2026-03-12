import Booking from "../models/Booking.js";
import Feedback from "../models/Feedback.js";
import asyncHandler from "../utils/asyncHandler.js";
import { refreshVenueRatings } from "./venueController.js";

export const addFeedback = asyncHandler(async (req, res) => {
  const { venueId, rating, comment } = req.body;

  if (!venueId || !rating || !comment) {
    res.status(400);
    throw new Error("Venue, rating, and comment are required");
  }

  const booking = await Booking.findOne({ player: req.user._id, venue: venueId });
  if (!booking) {
    res.status(403);
    throw new Error("Book the venue before leaving feedback");
  }

  const feedback = await Feedback.create({
    venue: venueId,
    user: req.user._id,
    rating,
    comment
  });

  await refreshVenueRatings(venueId);

  const populatedFeedback = await Feedback.findById(feedback._id).populate("user", "name");
  res.status(201).json(populatedFeedback);
});
