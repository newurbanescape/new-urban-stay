// ✏️ Edit everything here. Each property has its own location, price, Airbnb link and photos.
const img = (p) => `${import.meta.env.BASE_URL}images/${p}`;

const P = {
  name: "New Urban Stay",
  tagline: "Fully furnished 1BHK and 1RK stays — hotel-style comfort with the privacy of home. Self check-in, fast Wi-Fi, and a stay that works for a night or a month.",
  logo: img("logo/new-urban-stay-logo.png"),
  whatsapp: "https://wa.me/91XXXXXXXXXX",
  // Google Form for booking requests. See README → "Connect the booking form".
  form: {
    url: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform",
    entries: { // entry IDs from the form's pre-filled link; leave "" for fields you don't prefill
      property: "entry.XXXX",
      checkin: "entry.XXXX",
      checkout: "entry.XXXX",
      nights: "entry.XXXX",
      guests: "entry.XXXX",
    },
  },
  units: [
    {
      label: "1BHK", desc: "Bedroom + living room + kitchen", location: "Area name, Indore",
      rate: 2499, cleaning: 300, maxGuests: 3, airbnbUrl: "https://www.airbnb.com/rooms/your-1bhk-id",
      gallery: [
        ["Living room", "1bhk/living-room.jpg", "#d98c5f", "#8a4b2e"],
        ["Bedroom", "1bhk/bedroom.jpg", "#e3c9a6", "#a47a4f"],
        ["Kitchen", "1bhk/kitchen.jpg", "#c9a58a", "#6b4a38"],
        ["Bathroom", "1bhk/bathroom.jpg", "#9bb08a", "#4f6444"],
        ["Balcony", "1bhk/balcony.jpg", "#7d8f6f", "#2f4030"],
      ],
    },
    {
      label: "1RK", desc: "Studio-style room + kitchenette", location: "Area name, Indore",
      rate: 1599, cleaning: 200, maxGuests: 2, airbnbUrl: "https://www.airbnb.com/rooms/your-1rk-id",
      gallery: [
        ["Room", "1rk/room.jpg", "#f0a96b", "#9a3f3a"],
        ["Kitchenette", "1rk/kitchenette.jpg", "#c9a58a", "#6b4a38"],
        ["Bathroom", "1rk/bathroom.jpg", "#9bb08a", "#4f6444"],
        ["Entrance", "1rk/entrance.jpg", "#7d8f6f", "#2f4030"],
      ],
    },
  ],
  about: [
    "Fully furnished, thoughtfully designed apartments for business trips, couples, families and relocations. Every unit is cleaned and sanitised before each check-in.",
    "Pick the 1BHK for extra space and a separate living area, or the 1RK for a smart, budget-friendly base.",
  ],
  amenities: [
    ["📶", "High-speed Wi-Fi"], ["❄️", "Air conditioning"], ["🍳", "Equipped kitchen"], ["📺", "Smart TV"],
    ["💼", "Work desk"], ["🔑", "Self check-in"], ["🚿", "24×7 hot water"], ["🔋", "Power backup"],
  ],
};

export default P;
