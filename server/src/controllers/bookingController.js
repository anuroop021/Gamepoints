import Booking from "../models/Booking.js";
import Venue from "../models/Venue.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createBooking = asyncHandler(async (req, res) => {
  const { venueId, slotId } = req.body;

  if (!venueId || !slotId) {
    res.status(400);
    throw new Error("Venue and slot are required");
  }

  const venue = await Venue.findById(venueId);
  if (!venue || venue.status !== "approved") {
    res.status(404);
    throw new Error("Venue not available for booking");
  }

  const reservedVenue = await Venue.findOneAndUpdate(
    { _id: venueId, status: "approved", slots: { $elemMatch: { _id: slotId, isBooked: false } } },
    { $set: { "slots.$.isBooked": true } },
    { new: true }
  );

  if (!reservedVenue) {
    res.status(409);
    throw new Error("Selected slot is already booked or unavailable");
  }

  const slot = reservedVenue.slots.id(slotId);
  if (!slot) {
    res.status(404);
    throw new Error("Slot not found");
  }

  const booking = await Booking.create({
    player: req.user._id,
    owner: reservedVenue.owner,
    venue: reservedVenue._id,
    slotId: slot._id,
    slotDate: slot.date,
    slotStartTime: slot.startTime,
    slotEndTime: slot.endTime,
    totalPrice: reservedVenue.pricePerHour
  });

  const populatedBooking = await Booking.findById(booking._id)
    .populate("venue", "name city area sportType imageUrl")
    .populate("owner", "name email phone")
    .populate("player", "name email");

  res.status(201).json(populatedBooking);
});

export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ player: req.user._id })
    .populate("venue", "name city area sportType imageUrl pricePerHour")
    .populate("owner", "name phone email")
    .sort({ createdAt: -1 });

  res.json(bookings);
});

export const getOwnerBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ owner: req.user._id })
    .populate("venue", "name city area sportType")
    .populate("player", "name email phone")
    .sort({ createdAt: -1 });

  res.json(bookings);
});
