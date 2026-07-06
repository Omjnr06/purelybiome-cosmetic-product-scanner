import { NextRequest, NextResponse } from 'next/server';
import { searchByName } from '../../../../lib/lookup';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ query: string }> }
) {
  const { query } = await params;
  
  const results = await searchByName(query);
  
  return NextResponse.json(results);
}