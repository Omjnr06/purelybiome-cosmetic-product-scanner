import { NextRequest, NextResponse } from 'next/server';
import { lookupBarcode } from '../../../../lib/lookup';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ barcode: string }> } 
) {
  const { barcode } = await params; 
  const productData = await lookupBarcode(barcode);
  return NextResponse.json(productData);
}