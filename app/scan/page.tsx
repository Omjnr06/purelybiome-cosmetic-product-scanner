"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Product } from '../../lib/types';
import ProductCard from '@/app/scan/components/ProductCard'; 

const DynamicScanner = dynamic(() => import('./Scanner'), { ssr: false });

export default function ScanPage() {
  const [barcodeInput, setBarcodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true); 

  const processBarcode = async (barcodeToLookup: string) => {
    if (!barcodeToLookup.trim()) return;

    setLoading(true);
    setError(null);
    setProduct(null);
    setIsScanning(false); 
    setBarcodeInput(barcodeToLookup);

    try {
      const res = await fetch(`/api/product/${barcodeToLookup.trim()}`);
      if (!res.ok) throw new Error('Failed to resolve route API');
      
      const data: Product = await res.json();
      setProduct(data);
    } catch (err) {
      setError('An error occurred while communicating with the lookup service.');
    } finally {
      setLoading(false);
    }
  };

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    processBarcode(barcodeInput);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px', textAlign: 'center' }}>
      <h1>Cosmetic Barcode Scanner</h1>
      
      {isScanning ? (
        <div style={{ margin: '20px 0' }}>
          <DynamicScanner onScanSuccess={processBarcode} />
          <p style={{ marginTop: '10px', color: '#666' }}>Point your phone camera at the barcode</p>
        </div>
      ) : (
        <button 
          onClick={() => setIsScanning(true)}
          style={{ marginBottom: '20px', padding: '8px 16px', borderRadius: '6px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Scan Another Product
        </button>
      )}

      <form onSubmit={handleManualLookup} style={{ margin: '24px 0', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Type barcode manually..."
          value={barcodeInput}
          onChange={(e) => setBarcodeInput(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #ccc', width: '250px' }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '10px 20px', borderRadius: '6px', background: '#0070f3', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          {loading ? 'Searching...' : 'Lookup'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {product && <ProductCard product={product} />}
    </div>
  );
}