import { Product } from './types';


export async function searchByName(query: string): Promise<Product[]> {
  try {
    const res = await fetch(`https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&json=1`);
    
    if (!res.ok) return [];
    
    const data = await res.json();
    if (!data.products || data.products.length === 0) return [];

    return data.products.slice(0, 5).map((p: any) => {
      const rawAllergens: string[] = p.allergens_tags || [];
      const cleanAllergens = rawAllergens.map((tag: string) => tag.replace(/^[a-z]{2}:/, ''));
      
      return {
        barcode: p.code || "unknown",
        name: p.product_name || "Unknown Product",
        brand: p.brands || undefined,
        imageUrl: p.image_front_small_url || p.image_url || null,
        ingredients: p.ingredients_text?.trim() ? p.ingredients_text : "No ingredient list provided.",
        allergens: cleanAllergens,
        found: true
      };
    });
  } catch (error) {
    return [];
  }
}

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

    const rawAllergens: string[] = p.allergens_tags || [];
    const cleanAllergens = rawAllergens.map(tag => tag.replace(/^[a-z]{2}:/, ''));

    const ingredientsText = p.ingredients_text?.trim() 
      ? p.ingredients_text 
      : "No ingredient list provided by the database.";

    return {
      barcode,
      name: p.product_name || "Unknown Product",
      brand: p.brands || undefined,
      imageUrl: p.image_url || null, 
      ingredients: ingredientsText,
      allergens: cleanAllergens,
      found: true
    };
  } catch (error) {
    return { barcode, name: "Network error occurred", found: false };
  }
}