import { readIngredientsFromImage } from '@/lib/ocr';

const emptyProduct = { barcode: '', name: '', ingredients: '', allergens: [], found: false };

export async function POST(req: Request) {
  try {
    const { image } = await req.json();
    if (!image || typeof image !== 'string') {
      return Response.json(emptyProduct, { status: 400 });
    }
    const product = await readIngredientsFromImage(image);
    return Response.json(product);
  } catch {
    return Response.json(emptyProduct, { status: 500 });
  }
}