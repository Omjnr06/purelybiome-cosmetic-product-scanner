export type Product = {
    barcode: string;
    name: string;
    brand?: string;
    imageUrl?: string;
    ingredients?: string;
    ingredientsList?: string[];
    allergens?: string[];
    found: boolean;
}