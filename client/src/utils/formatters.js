export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);
};

export const formatSlotLabel = (slot) => `${slot.date} | ${slot.startTime} - ${slot.endTime}`;

export const getOpenSlotsCount = (slots = []) => slots.filter((slot) => !slot.isBooked).length;
