import mongoose from "mongoose";

const slotSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true
    },
    startTime: {
      type: String,
      required: true
    },
    endTime: {
      type: String,
      required: true
    },
    isBooked: {
      type: Boolean,
      default: false
    }
  },
  { _id: true }
);

const venueSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    sportType: {
      type: String,
      enum: ["Cricket", "Football", "Badminton", "Tennis"],
      required: true
    },
    description: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    area: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true
    },
    imageUrl: {
      type: String,
      default: ""
    },
    amenities: {
      type: [String],
      default: []
    },
    pricePerHour: {
      type: Number,
      required: true,
      min: 0
    },
    ratingAverage: {
      type: Number,
      default: 0
    },
    ratingCount: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },
    adminNotes: {
      type: String,
      default: ""
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    approvedAt: {
      type: Date,
      default: null
    },
    slots: {
      type: [slotSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const Venue = mongoose.model("Venue", venueSchema);

export default Venue;
