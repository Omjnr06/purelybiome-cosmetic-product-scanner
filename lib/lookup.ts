import { Product } from './types';

export async function lookupBarcode(barcode: string): Promise<Product> {
  try {
    const cleanBarcode = barcode.length === 12 ? `0${barcode}` : barcode;

    const res = await fetch(`https://world.openbeautyfacts.org/api/v2/product/${cleanBarcode}.json`);
    
    if (!res.ok) {
      return { barcode, name: "Error fetching data", found: false };
    }

    const data = await res.json();
    if (data.status !== 1 || !data.product) {
      return { barcode, name: "Product not found", found: false };
    }

    const p = data.product;
    return {
      barcode,
      name: p.product_name || "Unknown Product",
      brand: p.brands || "Unknown Brand",
      imageUrl: p.image_url,
      ingredients: p.ingredients_text,
      allergens: p.allergens_tags || [],
      found: true
    };
  } catch (error) {
    return { barcode, name: "Network error occurred", found: false };
  }
}