import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Venue from "./models/Venue.js";
import Booking from "./models/Booking.js";
import Feedback from "./models/Feedback.js";

dotenv.config();
await connectDB();

await Promise.all([
  Booking.deleteMany(),
  Feedback.deleteMany(),
  Venue.deleteMany(),
  User.deleteMany()
]);

const ownerPassword = await bcrypt.hash("owner123", 10);
const playerPassword = await bcrypt.hash("player123", 10);
const adminPassword = await bcrypt.hash("admin123", 10);

const [admin, ownerOne, ownerTwo, ownerThree, player] = await User.create([
  {
    name: "Gamepoints Admin",
    email: "admin@gamepoints.com",
    password: adminPassword,
    role: "admin",
    phone: "9000000000"
  },
  {
    name: "Rahul Arena",
    email: "owner@gamepoints.com",
    password: ownerPassword,
    role: "owner",
    phone: "9876543210"
  },
  {
    name: "Kiran Sports",
    email: "kiran@gamepoints.com",
    password: ownerPassword,
    role: "owner",
    phone: "9988776655"
  },
  {
    name: "Megha Courts",
    email: "megha@gamepoints.com",
    password: ownerPassword,
    role: "owner",
    phone: "9012345678"
  },
  {
    name: "Aisha Player",
    email: "player@gamepoints.com",
    password: playerPassword,
    role: "player",
    phone: "9123456780"
  }
]);

const approvedVenue = (data) => ({
  ...data,
  status: "approved",
  verifiedBy: admin._id,
  approvedAt: new Date(),
  adminNotes: "Verified and approved"
});

const pendingVenue = (data) => ({
  ...data,
  status: "pending",
  verifiedBy: null,
  approvedAt: null,
  adminNotes: "Awaiting verification"
});

await Venue.create([
  approvedVenue({
    owner: ownerOne._id,
    name: "GreenEdge Cricket Turf",
    sportType: "Cricket",
    description: "Well-lit 7v7 cricket turf with changing rooms and parking.",
    city: "Bengaluru",
    area: "HSR Layout",
    address: "24th Main Road, HSR Layout, Bengaluru",
    imageUrl: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Parking", "Floodlights", "Washrooms"],
    pricePerHour: 1500,
    slots: [
      { date: "2026-03-14", startTime: "06:00", endTime: "07:00" },
      { date: "2026-03-14", startTime: "07:00", endTime: "08:00" },
      { date: "2026-03-14", startTime: "20:00", endTime: "21:00" }
    ]
  }),
  approvedVenue({
    owner: ownerOne._id,
    name: "SmashHub Badminton Courts",
    sportType: "Badminton",
    description: "Indoor wooden courts built for fast local tournaments and evening practice.",
    city: "Bengaluru",
    area: "Indiranagar",
    address: "100 Feet Road, Indiranagar, Bengaluru",
    imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Indoor", "Seating", "Cafe"],
    pricePerHour: 900,
    slots: [
      { date: "2026-03-14", startTime: "18:00", endTime: "19:00" },
      { date: "2026-03-14", startTime: "19:00", endTime: "20:00" },
      { date: "2026-03-15", startTime: "07:00", endTime: "08:00" }
    ]
  }),
  approvedVenue({
    owner: ownerOne._id,
    name: "GoalForge Football Arena",
    sportType: "Football",
    description: "Premium 5-a-side football turf with night lighting and clean changing rooms.",
    city: "Bengaluru",
    area: "Koramangala",
    address: "80 Feet Road, Koramangala, Bengaluru",
    imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Floodlights", "Parking", "Drinking Water"],
    pricePerHour: 1800,
    slots: [
      { date: "2026-03-14", startTime: "19:00", endTime: "20:00" },
      { date: "2026-03-14", startTime: "20:00", endTime: "21:00" },
      { date: "2026-03-15", startTime: "06:00", endTime: "07:00" }
    ]
  }),
  approvedVenue({
    owner: ownerTwo._id,
    name: "AcePoint Tennis Center",
    sportType: "Tennis",
    description: "Hard court tennis venue suited for coaching sessions and weekend doubles.",
    city: "Bengaluru",
    area: "Whitefield",
    address: "ITPL Main Road, Whitefield, Bengaluru",
    imageUrl: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Coaching", "Parking", "Washrooms"],
    pricePerHour: 1200,
    slots: [
      { date: "2026-03-14", startTime: "06:00", endTime: "07:00" },
      { date: "2026-03-14", startTime: "07:00", endTime: "08:00" },
      { date: "2026-03-15", startTime: "17:00", endTime: "18:00" }
    ]
  }),
  approvedVenue({
    owner: ownerTwo._id,
    name: "Boundary Box Cricket Arena",
    sportType: "Cricket",
    description: "Compact cricket box with fresh turf, ideal for college evening matches.",
    city: "Hyderabad",
    area: "Madhapur",
    address: "Ayyappa Society Road, Madhapur, Hyderabad",
    imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Floodlights", "Scoreboard", "Parking"],
    pricePerHour: 1400,
    slots: [
      { date: "2026-03-14", startTime: "18:00", endTime: "19:00" },
      { date: "2026-03-14", startTime: "19:00", endTime: "20:00" },
      { date: "2026-03-15", startTime: "06:00", endTime: "07:00" }
    ]
  }),
  approvedVenue({
    owner: ownerTwo._id,
    name: "ShuttleNest Badminton Hub",
    sportType: "Badminton",
    description: "Airy indoor badminton courts with wooden flooring and spectator seating.",
    city: "Hyderabad",
    area: "Gachibowli",
    address: "Financial District Road, Gachibowli, Hyderabad",
    imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Indoor", "Seating", "Locker Area"],
    pricePerHour: 850,
    slots: [
      { date: "2026-03-14", startTime: "17:00", endTime: "18:00" },
      { date: "2026-03-14", startTime: "18:00", endTime: "19:00" },
      { date: "2026-03-15", startTime: "08:00", endTime: "09:00" }
    ]
  }),
  approvedVenue({
    owner: ownerThree._id,
    name: "Kickoff Football Grounds",
    sportType: "Football",
    description: "Spacious football turf near student hubs, great for regular team bookings.",
    city: "Hyderabad",
    area: "Kondapur",
    address: "Raghavendra Colony, Kondapur, Hyderabad",
    imageUrl: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Floodlights", "Parking", "Snacks Counter"],
    pricePerHour: 1700,
    slots: [
      { date: "2026-03-14", startTime: "20:00", endTime: "21:00" },
      { date: "2026-03-14", startTime: "21:00", endTime: "22:00" },
      { date: "2026-03-15", startTime: "07:00", endTime: "08:00" }
    ]
  }),
  approvedVenue({
    owner: ownerThree._id,
    name: "Topspin Tennis Lounge",
    sportType: "Tennis",
    description: "Modern tennis court with coaching access and smooth booking experience.",
    city: "Chennai",
    area: "Velachery",
    address: "Velachery Main Road, Chennai",
    imageUrl: "https://images.unsplash.com/photo-1617083934551-c3abb2d1e02d?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Coaching", "Washrooms", "Parking"],
    pricePerHour: 1100,
    slots: [
      { date: "2026-03-14", startTime: "06:00", endTime: "07:00" },
      { date: "2026-03-14", startTime: "17:00", endTime: "18:00" },
      { date: "2026-03-15", startTime: "18:00", endTime: "19:00" }
    ]
  }),
  approvedVenue({
    owner: ownerThree._id,
    name: "Campus Smash Courts",
    sportType: "Badminton",
    description: "Budget-friendly badminton courts popular with students and college clubs.",
    city: "Chennai",
    area: "Adyar",
    address: "LB Road, Adyar, Chennai",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Indoor", "Budget Friendly", "Water"],
    pricePerHour: 700,
    slots: [
      { date: "2026-03-14", startTime: "16:00", endTime: "17:00" },
      { date: "2026-03-14", startTime: "17:00", endTime: "18:00" },
      { date: "2026-03-15", startTime: "08:00", endTime: "09:00" }
    ]
  }),
  approvedVenue({
    owner: ownerOne._id,
    name: "ArenaX Football Turf",
    sportType: "Football",
    description: "Fast-paced football turf with good access from college zones and metro stops.",
    city: "Chennai",
    area: "OMR",
    address: "Rajiv Gandhi Salai, OMR, Chennai",
    imageUrl: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Floodlights", "Parking", "Washrooms"],
    pricePerHour: 1600,
    slots: [
      { date: "2026-03-14", startTime: "19:00", endTime: "20:00" },
      { date: "2026-03-14", startTime: "20:00", endTime: "21:00" },
      { date: "2026-03-15", startTime: "06:00", endTime: "07:00" }
    ]
  }),
  pendingVenue({
    owner: ownerThree._id,
    name: "Marina Box Cricket Hub",
    sportType: "Cricket",
    description: "Freshly submitted cricket venue waiting for admin verification before going live.",
    city: "Chennai",
    area: "Thoraipakkam",
    address: "Thoraipakkam Main Road, Chennai",
    imageUrl: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Floodlights", "Parking", "Washrooms"],
    pricePerHour: 1450,
    slots: [
      { date: "2026-03-14", startTime: "18:00", endTime: "19:00" },
      { date: "2026-03-14", startTime: "19:00", endTime: "20:00" }
    ]
  })
]);

console.log("Seed complete");
process.exit(0);
