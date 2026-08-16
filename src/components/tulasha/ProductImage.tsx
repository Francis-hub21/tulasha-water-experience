import bottle500Asset from "@/assets/tulasha-500ml-bottle.png.asset.json";
import bottle18lAsset from "@/assets/tulasha-18l-bottle.png.asset.json";
import bottle1lAsset from "@/assets/tulasha-1l-real.png.asset.json";
import bottle15lAsset from "@/assets/tulasha-1-5l-real.png.asset.json";
import bottle5lAsset from "@/assets/tulasha-5l-real.png.asset.json";
import bottle10lAsset from "@/assets/tulasha-10l-real.png.asset.json";

const bottle500 = bottle500Asset.url;
const bottle18l = bottle18lAsset.url;

const map: Record<string, string> = {
  "tulasha-500ml": bottle500,
  "tulasha-1l": bottle1lAsset.url,
  "tulasha-1.5l": bottle15lAsset.url,
  "tulasha-5l": bottle5lAsset.url,
  "tulasha-10l": bottle10lAsset.url,
  "tulasha-18.9l": bottle18l,
  "refill-18-9l": bottle18l,
  "refill-10l": bottle10lAsset.url,
};

export function productImage(id: string): string {
  return map[id] ?? bottle500;
}
