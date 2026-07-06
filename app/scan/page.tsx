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
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true); 

  const processBarcode = async (barcodeToLookup: string) => {
    setLoading(true);
    setError(null);
    setProduct(null);
    setSearchResults([]);
    setIsScanning(false); 
    setBarcodeInput(barcodeToLookup);

    try {
      const res = await fetch(`/api/product/${barcodeToLookup.trim()}`);
      if (!res.ok) throw new Error('API failed');
      const data: Product = await res.json();
      setProduct(data);
    } catch (err) {
      setError('An error occurred during barcode lookup.');
    } finally {
      setLoading(false);
    }
  };

  const processNameSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setProduct(null);
    setSearchResults([]);
    setIsScanning(false);

    try {
      const res = await fetch(`/api/search/${encodeURIComponent(query.trim())}`);
      if (!res.ok) throw new Error('Search failed');
      const data: Product[] = await res.json();
      
      if (data.length === 0) {
        setError(`No products found matching "${query}"`);
      } else {
        setSearchResults(data);
      }
    } catch (err) {
      setError('An error occurred while searching by name.');
    } finally {
      setLoading(false);
    }
  };

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const input = barcodeInput.trim();
    if (!input) return;

    if (/^\d+$/.test(input) && input.length >= 8) {
      processBarcode(input);
    } else {
      processNameSearch(input);
    }
  };

  const resetScanner = () => {
    setIsScanning(true);
    setProduct(null);
    setSearchResults([]);
    setError(null);
    setBarcodeInput('');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px', textAlign: 'center' }}>
      <h1>Cosmetic Barcode Scanner</h1>

      {loading && (
        <div style={{ padding: '40px' }}>
          <h2>Searching database...</h2>
        </div>
      )}
      
      {isScanning && !loading && (
        <div style={{ margin: '20px 0' }}>
          <DynamicScanner onScanSuccess={processBarcode} />
          <p style={{ marginTop: '10px', color: '#666' }}>Point your phone camera at the barcode</p>

          <form onSubmit={handleManualLookup} style={{ margin: '24px 0', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Barcode or Product Name..."
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #ccc', width: '250px', color: '#000' }}
            />
            <button type="submit" disabled={loading} style={{ padding: '10px 20px', borderRadius: '6px', background: '#0070f3', color: '#fff', border: 'none', cursor: 'pointer' }}>
              Search
            </button>
          </form>
        </div>
      )}

      {!isScanning && !loading && searchResults.length > 0 && !product && (
        <div style={{ textAlign: 'left', marginTop: '20px' }}>
          <h3>Select a Product:</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {searchResults.map((item, index) => (
              <div 
                key={index} 
                onClick={() => {
                  setProduct(item);   
                  setSearchResults([]);   
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', border: '1px solid #eaeaea', borderRadius: '8px', cursor: 'pointer', background: '#fff' }}
              >
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                ) : (
                  <div style={{ width: '50px', height: '50px', background: '#eee', borderRadius: '4px' }} />
                )}
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: '#111' }}>{item.name}</h4>
                  {item.brand && <span style={{ fontSize: '0.85rem', color: '#666' }}>{item.brand}</span>}
                </div>
              </div>
            ))}
          </div>
          <button onClick={resetScanner} style={{ marginTop: '20px', padding: '8px 16px', borderRadius: '6px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Cancel Search
          </button>
        </div>
      )}

      {!isScanning && !loading && product && product.found && (
        <div>
          <ProductCard product={product} />
          <button onClick={resetScanner} style={{ marginTop: '20px', padding: '8px 16px', borderRadius: '6px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Scan Another Product
          </button>
        </div>
      )}

      {!isScanning && !loading && ((product && !product.found) || error) && (
        <div style={{ marginTop: '20px', padding: '20px', background: '#ffebee', borderRadius: '8px', color: '#d32f2f' }}>
          <h3>Product Not Found</h3>
          <p>{error || `We couldn't find barcode ${barcodeInput} in the database.`}</p>
          <button onClick={resetScanner} style={{ marginTop: '20px', padding: '8px 16px', borderRadius: '6px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}