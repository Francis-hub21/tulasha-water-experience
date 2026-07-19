import bottle500Asset from "@/assets/tulasha-500ml-bottle.png.asset.json";
import bottle18lAsset from "@/assets/tulasha-18l-bottle.png.asset.json";
import bottle350 from "@/assets/product-500ml.png";
import bottle1l from "@/assets/product-1l.png";
import bottle5l from "@/assets/product-5l.png";

const bottle500 = bottle500Asset.url;
const bottle18l = bottle18lAsset.url;

const map: Record<string, string> = {
  "tulasha-350ml": bottle350,
  "tulasha-500ml": bottle500,
  "tulasha-1l": bottle1l,
  "tulasha-1.5l": bottle1l,
  "tulasha-5l": bottle5l,
  "tulasha-10l": bottle5l,
  "tulasha-18.9l": bottle18l,
  "tulasha-20l": bottle5l,
  "refill-18-9l": bottle18l,
  "refill-10l": bottle5l,
};

export function productImage(id: string): string {
  return map[id] ?? bottle500;
}
