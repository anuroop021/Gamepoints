import Booking from "../models/Booking.js";
import Feedback from "../models/Feedback.js";
import User from "../models/User.js";
import Venue from "../models/Venue.js";
import asyncHandler from "../utils/asyncHandler.js";

const applyRatingStats = async (venueId) => {
  const ratings = await Feedback.find({ venue: venueId });
  const ratingCount = ratings.length;
  const ratingAverage = ratingCount
    ? ratings.reduce((sum, item) => sum + item.rating, 0) / ratingCount
    : 0;

  await Venue.findByIdAndUpdate(venueId, {
    ratingCount,
    ratingAverage: Number(ratingAverage.toFixed(1))
  });
};

const buildVenueSort = (sortBy) => {
  switch (sortBy) {
    case "priceLowToHigh":
      return { pricePerHour: 1, createdAt: -1 };
    case "priceHighToLow":
      return { pricePerHour: -1, createdAt: -1 };
    case "popular":
      return { ratingCount: -1, ratingAverage: -1, createdAt: -1 };
    default:
      return { createdAt: -1 };
  }
};

export const getPlatformStats = asyncHandler(async (req, res) => {
  const [ownerCount, playerCount, bookingCount] = await Promise.all([
    User.countDocuments({ role: "owner" }),
    User.countDocuments({ role: "player" }),
    Booking.countDocuments()
  ]);

  res.json({ ownerCount, playerCount, bookingCount });
});

export const getVenueFilters = asyncHandler(async (req, res) => {
  const cities = await Venue.distinct("city", { status: "approved" });
  res.json({ cities: cities.sort((a, b) => a.localeCompare(b)) });
});

export const getVenues = asyncHandler(async (req, res) => {
  const { city, sportType, maxPrice, availability, sortBy } = req.query;
  const query = { status: "approved" };

  if (city) {
    query.city = city;
  }

  if (sportType) {
    query.sportType = sportType;
  }

  if (maxPrice) {
    query.pricePerHour = { $lte: Number(maxPrice) };
  }

  if (availability === "true") {
    query["slots.isBooked"] = false;
  }

  const venues = await Venue.find(query)
    .populate("owner", "name email phone")
    .sort(buildVenueSort(sortBy));

  res.json(venues);
});

export const getVenueById = asyncHandler(async (req, res) => {
  const venue = await Venue.findById(req.params.id).populate("owner", "name email phone");

  if (!venue || venue.status !== "approved") {
    res.status(404);
    throw new Error("Venue not found");
  }

  const feedback = await Feedback.find({ venue: venue._id })
    .populate("user", "name")
    .sort({ createdAt: -1 });

  res.json({ venue, feedback });
});

export const createVenue = asyncHandler(async (req, res) => {
  const venue = await Venue.create({
    ...req.body,
    owner: req.user._id,
    amenities: req.body.amenities || [],
    slots: req.body.slots || [],
    status: "pending",
    verifiedBy: null,
    approvedAt: null,
    adminNotes: ""
  });

  res.status(201).json(venue);
});

export const updateVenue = asyncHandler(async (req, res) => {
  const venue = await Venue.findOne({ _id: req.params.id, owner: req.user._id });

  if (!venue) {
    res.status(404);
    throw new Error("Venue not found");
  }

  Object.assign(venue, {
    ...req.body,
    amenities: req.body.amenities || venue.amenities,
    slots: req.body.slots || venue.slots,
    status: "pending",
    adminNotes: "",
    verifiedBy: null,
    approvedAt: null
  });

  const updatedVenue = await venue.save();
  res.json(updatedVenue);
});

export const deleteVenue = asyncHandler(async (req, res) => {
  const venue = await Venue.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

  if (!venue) {
    res.status(404);
    throw new Error("Venue not found");
  }

  res.json({ message: "Venue removed" });
});

export const getOwnerVenues = asyncHandler(async (req, res) => {
  const venues = await Venue.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json(venues);
});

export const getAdminVenues = asyncHandler(async (req, res) => {
  const status = req.query.status || "pending";
  const filter = status === "all" ? {} : { status };
  const venues = await Venue.find(filter)
    .populate("owner", "name email phone")
    .populate("verifiedBy", "name")
    .sort({ createdAt: -1 });

  res.json(venues);
});

export const approveVenue = asyncHandler(async (req, res) => {
  const venue = await Venue.findById(req.params.id);

  if (!venue) {
    res.status(404);
    throw new Error("Venue not found");
  }

  venue.status = "approved";
  venue.adminNotes = req.body?.adminNotes || "Approved by admin";
  venue.verifiedBy = req.user._id;
  venue.approvedAt = new Date();

  const updatedVenue = await venue.save();
  res.json(updatedVenue);
});

export const rejectVenue = asyncHandler(async (req, res) => {
  const venue = await Venue.findById(req.params.id);

  if (!venue) {
    res.status(404);
    throw new Error("Venue not found");
  }

  venue.status = "rejected";
  venue.adminNotes = req.body?.adminNotes || "Needs manual verification";
  venue.verifiedBy = req.user._id;
  venue.approvedAt = null;

  const updatedVenue = await venue.save();
  res.json(updatedVenue);
});

export const refreshVenueRatings = async (venueId) => {
  await applyRatingStats(venueId);
};
