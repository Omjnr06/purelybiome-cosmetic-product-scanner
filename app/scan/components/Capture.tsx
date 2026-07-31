"use client";

import React, { useRef, useState } from 'react';
import styles from './Capture.module.css';

interface CaptureProps {
  onCapture: (dataUrl: string) => void;
}

export default function Capture({ onCapture }: CaptureProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);
      onCapture(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={styles.wrapper}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className={styles.hiddenInput}
      />

      {preview ? (
        <img src={preview} alt="Captured ingredients" className={styles.preview} />
      ) : (
        <button className={styles.captureButton} onClick={() => inputRef.current?.click()}>
          <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z" />
            <circle cx="13" cy="13" r="4" />
          </svg>
          <span className={styles.label}>Take a photo of the ingredients</span>
          <span className={styles.hint}>Fill the frame with the panel, straight-on, good light</span>
        </button>
      )}
    </div>
  );
}