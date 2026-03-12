export const sports = ["Cricket", "Football", "Badminton", "Tennis"];

export const initialVenueForm = {
  name: "",
  sportType: "Cricket",
  description: "",
  city: "",
  area: "",
  address: "",
  imageUrl: "",
  amenitiesInput: "",
  pricePerHour: "",
  slotsInput: ""
};

export const buildVenuePayload = (form, existingVenue) => {
  const existingSlots = existingVenue?.slots || [];

  return {
    name: form.name,
    sportType: form.sportType,
    description: form.description,
    city: form.city,
    area: form.area,
    address: form.address,
    imageUrl: form.imageUrl,
    pricePerHour: Number(form.pricePerHour),
    amenities: form.amenitiesInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    slots: form.slotsInput
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [date, startTime, endTime] = line.split("|").map((item) => item.trim());
        const existingSlot = existingSlots.find(
          (slot) => slot.date === date && slot.startTime === startTime && slot.endTime === endTime
        );

        return existingSlot
          ? { _id: existingSlot._id, date, startTime, endTime, isBooked: existingSlot.isBooked }
          : { date, startTime, endTime, isBooked: false };
      })
  };
};

export const hydrateVenueForm = (venue) => ({
  name: venue.name || "",
  sportType: venue.sportType || "Cricket",
  description: venue.description || "",
  city: venue.city || "",
  area: venue.area || "",
  address: venue.address || "",
  imageUrl: venue.imageUrl || "",
  amenitiesInput: (venue.amenities || []).join(", "),
  pricePerHour: venue.pricePerHour || "",
  slotsInput: (venue.slots || [])
    .map((slot) => `${slot.date} | ${slot.startTime} | ${slot.endTime}`)
    .join("\n")
});
