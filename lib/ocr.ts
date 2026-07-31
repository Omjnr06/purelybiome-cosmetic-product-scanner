import { Product } from './types';
import { findAllergens } from './allergens';

export async function extractTextFromImage(base64Image: string): Promise<string> {
  const key = process.env.GOOGLE_CLOUD_VISION_API_KEY;
  if (!key) throw new Error('Missing GOOGLE_CLOUD_VISION_API_KEY');

  const res = await fetch(`https://vision.googleapis.com/v1/images:annotate?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      requests: [
        { image: { content: base64Image }, features: [{ type: 'DOCUMENT_TEXT_DETECTION' }] },
      ],
    }),
  });

  if (!res.ok) return '';
  const data = await res.json();
  return data.responses?.[0]?.fullTextAnnotation?.text ?? '';
}

export function parseIngredients(rawText: string): string[] {
  if (!rawText.trim()) return [];

  const flattened = rawText.replace(/\s+/g, ' ').trim();
  const match = flattened.match(/ingredients?\s*[:\-]?\s*(.+)/i);
  let section = match ? match[1] : flattened;
  section = section.replace(/^.*?ingr[ée]dients?\s*[:\-]?\s*/i, '');

  const tokens = section
    .replace(/[•·|]/g, ',')
    .split(',')
    .map((t) => t.trim().replace(/^[\/:\s]+/, '').replace(/\.$/, ''))
    .filter((t) => t.length >= 2);

  const cleaned: string[] = [];
  for (const token of tokens) {
    if (/\d{3,}/.test(token)) break;
    if (/(owned|license|imported|unilever|toronto|ontario|comments|www|\.ca)/i.test(token)) break;
    if (token.split(' ').length > 6) break;
    cleaned.push(token);
  }

  return cleaned;
}

export async function readIngredientsFromImage(base64Image: string): Promise<Product> {
  try {
    const rawText = await extractTextFromImage(base64Image);
    if (!rawText.trim()) {
      return { barcode: '', name: '', ingredients: '', ingredientsList: [], allergens: [], found: false };
    }

    const ingredientsList = parseIngredients(rawText);
    const allergens = findAllergens(ingredientsList);

    return {
      barcode: '',
      name: '',
      ingredients: ingredientsList.join(', ') || 'No ingredients detected.',
      ingredientsList,
      allergens,
      found: ingredientsList.length > 0,
    };
  } catch {
    return { barcode: '', name: '', ingredients: '', ingredientsList: [], allergens: [], found: false };
  }
}