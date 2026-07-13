import bottle500 from "@/assets/product-500ml.png";
import bottle1l from "@/assets/product-1l.png";
import bottle5l from "@/assets/product-5l.png";

const map: Record<string, string> = {
  "tulasha-500ml": bottle500,
  "tulasha-1l": bottle1l,
  "tulasha-5l": bottle5l,
};

export function productImage(id: string): string {
  return map[id] ?? bottle500;
}
