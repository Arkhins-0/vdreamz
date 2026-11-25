// Everything here comes from the VDreamz Caters letterhead (brand/letterhead.pdf).
export const site = {
  name: "VDreamz Caters",
  tagline: "Taste the difference",
  phoneDisplay: "96981 48486",
  phoneIntl: "919698148486",
  email: "vdreamz.caters@gmail.com",
  iso: "ISO 9001:2015",
  fssai: "12424002003518",
  address: {
    line1: "No. 13, School Street",
    line2: "Near Vijayakanth Memorial Hall",
    city: "Koyambedu, Chennai",
    pin: "600107",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.13+School+Street+Near+Vijayakanth+Memorial+Hall+Koyambedu+Chennai+600107",
};

export const occasions = [
  { name: "Weddings", note: "From the morning tiffin to the wedding lunch." },
  { name: "Engagements", note: "A considered spread for both families." },
  { name: "Birthday parties", note: "Snacks and meals for every age." },
  { name: "Receptions", note: "Buffets and live counters for the evening." },
  { name: "Housewarmings", note: "A traditional leaf meal in your new home." },
  { name: "Corporate events", note: "Office lunches, meetings and launches." },
];

export const tel = `tel:+${site.phoneIntl}`;

// The message a WhatsApp chat or an email starts with: the visitor only fills in the blanks and presses send.
export const enquiry =
  "Hi VDreamz Caters, I'd like to know the details of your catering services for an upcoming event. " +
  "Could you please share your menu options and prices?\n\n" +
  "Event:\nDate:\nNumber of guests:\nVenue / area:\nVeg or non-veg:";

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Catering enquiry")}&body=${encodeURIComponent(enquiry)}`;
export const whatsapp = (text: string = enquiry) =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`;
