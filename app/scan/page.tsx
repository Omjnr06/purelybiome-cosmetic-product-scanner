"use client";

import React, { useState } from 'react';
import { Product } from '../../lib/types';
import ProductCard from './components/ProductCard';

export default function ScanPage() {
  const [barcodeInput, setBarcodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleManualLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    setLoading(true);
    setError(null);
    setProduct(null);

    try {
      const res = await fetch(`/api/product/${barcodeInput.trim()}`);
      if (!res.ok) throw new Error('Failed to resolve route API');
      
      const data: Product = await res.json();
      setProduct(data);
    } catch (err) {
      setError('An error occurred while communicating with the lookup service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px', textAlign: 'center' }}>
      <h1>Cosmetic Barcode Scanner</h1>
      <p style={{ color: '#666' }}>[Webcam Offline Mode] Enter a barcode string manually to test the UI pipeline.</p>
      
      <form onSubmit={handleManualLookup} style={{ margin: '24px 0', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <input
          type="text"
          placeholder="e.g. 03606000537316"
          value={barcodeInput}
          onChange={(e) => setBarcodeInput(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #ccc', width: '250px' }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '10px 20px', borderRadius: '6px', background: '#0070f3', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          {loading ? 'Searching...' : 'Lookup Barcode'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {product && <ProductCard product={product} />}
    </div>
  );
}