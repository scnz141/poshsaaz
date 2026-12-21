import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { newArrivals, products } from "./products";
import { catalogue, deliveryImage } from "./shop";

const prices = {
  "pink-red-floral-clock": "₹900",
  "lifestyle-clock": "₹1,650",
  "sg3-clock": "₹1,600",
  "lavender-clock": "₹1,500",
  "red-floral-name-hoop": "₹1,300",
  "lavender-pearl-ornament": "₹400",
  "car-dashboard-ring": "₹350",
  "lavender-candle-stand": "₹450",
  "sunflower-mirror": "₹360",
  "custom-wall-hanging-15-inch": "₹1,500",
};

describe("product catalog", () => {
  it("uses one entry per product across the storefront", () => {
    expect(new Set(products.map(p => p.id)).size).toBe(products.length);
    expect(catalogue).toEqual(products);
  });

  it("lists the sunflower design once under Customized Mirror", () => {
    const matches = catalogue.filter(p => p.title === "Customized Mirror");
    expect(matches.map(p => p.id)).toEqual(["sunflower-mirror"]);
  });

  it.each(Object.entries(prices))("lists %s at %s", (id, price) => {
    const item = catalogue.find(p => p.id === id);
    expect(item?.price).toBe(price);
    expect(newArrivals).toContain(item);
  });

  it("keeps the dashboard ring separate from the lavender ornament", () => {
    const pending = products.filter(p => !p.image);
    expect(pending.map(p => p.id)).toEqual(["car-dashboard-ring"]);
    expect(pending[0].images).toEqual([]);
    expect(products.find(p => p.id === "lavender-pearl-ornament")?.image).toBe(
      "/shop/lavender-pearl-ornament.webp"
    );
  });

  it("serves the new photos through Cloudinary with local backups", () => {
    for (const product of newArrivals.filter(p => p.image)) {
      expect(product.images[0]).toMatch(
        /^https:\/\/res\.cloudinary\.com\/dtcy9bbux\/image\/upload\/v[0-9]+\/poshsaaz\/catalog\//
      );
      expect(product.images[0]).toContain("/" + product.id + "-");
      expect(product.detailFallback).toBe(
        "/shop/" + product.id + "-detail.webp"
      );
      expect(deliveryImage(product.images[0], 640)).toContain(
        "/f_auto,q_auto,c_limit,w_640/"
      );
      expect(deliveryImage(product.image, 640)).toBe(product.image);
    }
  });

  it("ships every thumbnail and local gallery image", () => {
    for (const p of products) {
      const localImages = [
        p.image,
        p.detailFallback ?? "",
        ...p.images.filter(src => src.startsWith("/")),
      ];
      p.images.forEach((_, i) => {
        if (i) localImages.push(`/shop/${p.id}-${i}.webp`);
      });
      for (const path of localImages.filter(Boolean)) {
        const file = new URL("../../public" + path, import.meta.url);
        expect(existsSync(file), path).toBe(true);
      }
    }
  });
});
