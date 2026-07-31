"use client";

import React, { useRef, useState } from 'react';
import styles from './Capture.module.css';

interface CaptureProps {
  onCapture: (dataUrl: string) => void;
}

export default function Capture({ onCapture }: CaptureProps) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const libraryRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      const maxDim = 2000;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setPreview(dataUrl);
      onCapture(dataUrl);
      URL.revokeObjectURL(objectUrl);
    };

    img.src = objectUrl;
  };

  return (
    <div className={styles.wrapper}>
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className={styles.hiddenInput}
      />
      <input
        ref={libraryRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className={styles.hiddenInput}
      />

      {preview ? (
        <img src={preview} alt="Captured ingredients" className={styles.preview} />
      ) : (
        <div className={styles.panel}>
          <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z" />
            <circle cx="13" cy="13" r="4" />
          </svg>
          <span className={styles.label}>Scan an ingredients panel</span>
          <span className={styles.hint}>Fill the frame with the panel, straight-on, good light</span>

          <div className={styles.buttons}>
            <button className={styles.primary} onClick={() => cameraRef.current?.click()}>
              Take Photo
            </button>
            <button className={styles.secondary} onClick={() => libraryRef.current?.click()}>
              Choose from Library
            </button>
          </div>
        </div>
      )}
    </div>
  );
}