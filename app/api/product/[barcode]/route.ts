// app/api/product/[barcode]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { lookupBarcode } from '../../../../lib/lookup';

export async function GET(
  request: NextRequest,
  // 1. Wrap the params type in a Promise
  { params }: { params: Promise<{ barcode: string }> } 
) {
  // 2. Await the params before extracting the barcode
  const { barcode } = await params; 
  
  const productData = await lookupBarcode(barcode);
  
  return NextResponse.json(productData);
}