"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Product } from '../../lib/types';
import ProductCard from '@/app/scan/components/ProductCard';
import ConfirmEdit from '@/app/scan/components/ConfirmEdit';

const Capture = dynamic(() => import('./components/Capture'), { ssr: false });

type Stage = 'capture' | 'loading' | 'confirm' | 'result' | 'error';

export default function ScanPage() {
  const [stage, setStage] = useState<Stage>('capture');
  const [product, setProduct] = useState<Product | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = async (dataUrl: string) => {
    setStage('loading');
    setError(null);
    setCapturedImage(dataUrl);

    try {
      const res = await fetch('/api/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: dataUrl.split(',')[1] }),
      });
      if (!res.ok) throw new Error('OCR request failed');
      const data: Product = await res.json();

      if (!data.found) {
        setError("We couldn't read any ingredients. Try a clearer, straight-on photo.");
        setStage('error');
        return;
      }
      setProduct({ ...data, imageUrl: dataUrl });
      setStage('confirm');
    } catch {
      setError('Something went wrong reading the image.');
      setStage('error');
    }
  };

  const handleConfirm = (finalProduct: Product) => {
    setProduct(finalProduct);
    setStage('result');
  };

  const reset = () => {
    setStage('capture');
    setProduct(null);
    setCapturedImage(null);
    setError(null);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px', textAlign: 'center' }}>
      <h1>Ingredient Scanner</h1>

      {stage === 'capture' && (
        <>
          <Capture onCapture={handleCapture} />
          <p style={{ marginTop: '10px', color: '#666' }}>
            Photograph the ingredients panel to check what's inside
          </p>
        </>
      )}

      {stage === 'loading' && (
        <div style={{ padding: '40px' }}>
          <h2>Reading ingredients...</h2>
        </div>
      )}

      {stage === 'confirm' && product && (
        <ConfirmEdit product={product} onConfirm={handleConfirm} onRetake={reset} />
      )}

      {stage === 'result' && product && (
        <div>
          <ProductCard product={product} />
          <button onClick={reset} style={{ marginTop: '20px', padding: '8px 16px', borderRadius: '6px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Scan Another
          </button>
        </div>
      )}

      {stage === 'error' && (
        <div style={{ marginTop: '20px', padding: '20px', background: '#ffebee', borderRadius: '8px', color: '#d32f2f' }}>
          <h3>Couldn't read the label</h3>
          <p>{error}</p>
          <button onClick={reset} style={{ marginTop: '20px', padding: '8px 16px', borderRadius: '6px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}