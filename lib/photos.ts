// VDreamz Caters' own photos, from their events.
export type Photo = { src: string; w: number; h: number; alt: string; caption: string };

const photo = (name: string, w: number, h: number, alt: string, caption = ""): Photo => ({
  src: `/photos/${name}.jpg`,
  w,
  h,
  alt,
  caption,
});

export const heroPhoto = photo(
  "lunch-leaf", 1203, 960,
  "A full lunch on a banana leaf: rice, biryani, chapati, appalam, curries and a clay pot of payasam",
);

export const teamPhoto = photo("team", 1500, 1000, "The VDreamz Caters team in their uniforms, standing together in a dining hall");

export const hallPhoto = photo(
  "hall", 1599, 899,
  "A dining hall with long rows of tables laid with banana leaves, VDreamz staff serving the guests",
);

/** One photo for each way of serving, in the order of the services list. */
export const servicePhotos = {
  leaf: photo("leaf-service", 1440, 960, "A VDreamz server in uniform serving a guest on a banana leaf"),
  buffet: photo("fruit-counter", 1440, 960, "A buffet counter with bowls of cut watermelon, papaya and pineapple"),
  live: photo("live-counter", 1440, 960, "Onion uttapams cooking on a hot tawa at a live counter"),
  delivered: photo("biryani-plates", 1500, 1000, "Dozens of plates of biryani laid out on a large tray, ready to serve"),
};

export const galleryPhotos: Photo[] = [
  photo("breakfast-leaf", 1131, 960, "A breakfast leaf with poori, idiyappam, uttapam, vada, kesari and chutneys", "Morning tiffin on the leaf"),
  photo("vada-leaf", 1440, 960, "Crisp medu vadas on a banana leaf", "Medu vada"),
  photo("chicken-fry", 1238, 960, "A steel bowl of spicy chicken fry", "Chicken fry"),
  photo("uttapam", 1440, 960, "Golden uttapams on a leaf in a steel bowl", "Uttapam, off the tawa"),
  photo("serving-leaf", 1440, 960, "A ladle serving curry onto a banana leaf beside chutney", "Served at your seat"),
  photo("payasam-pot", 1440, 960, "A small clay pot of payasam on a banana leaf", "Payasam in a clay pot"),
];
