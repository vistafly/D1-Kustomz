const MAP_QUERY = "D1 kuztomz & restorationz, 6754 E Conejo Ave, Selma, CA 93662";

export const SHOP = {
  name: "D1 Kustomz & Restorationz",
  shortName: "D1 Kustomz",
  city: "Selma, CA",
  phone: "(559) 000-0000",
  phoneHref: "tel:+15590000000",
  email: "info@d1kustomz.com",
  emailHref: "mailto:info@d1kustomz.com",
  addressLine1: "6754 E Conejo Ave",
  addressLine2: "Selma, CA 93662",
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`,
  mapDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`,
  mapPlaceUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`,
  hours: [
    { day: "Mon – Fri", time: "8:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
};
