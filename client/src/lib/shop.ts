import { products as catalogue } from "./products";

export { catalogue };
export const newArrivalsLink = "/products?collection=new";
export const whatsapp = "https://wa.me/918082757627";
export const instagram = "https://www.instagram.com/poshsaaz";
export const categoryLink = (name: string) =>
  "/products?category=" + encodeURIComponent(name);

const categoryOrder = [
  "Bouquets",
  "Wall Clocks",
  "Hairbands",
  "Flower Pots",
  "Earrings",
  "Wall Décor",
  "Keychains",
  "Curtain Tiebacks",
  "Mobile Covers",
  "Bookmarks",
];
export const categories = Array.from(
  new Set([...categoryOrder, ...catalogue.map(p => p.category)])
).filter(name => catalogue.some(item => item.category === name));

export function deliveryImage(url: string, width: number) {
  return url.replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto,c_limit,w_${width}/`
  );
}
