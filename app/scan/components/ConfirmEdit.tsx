"use client";

import React, { useMemo, useState } from 'react';
import { Product } from '@/lib/types';
import { findAllergens } from '@/lib/allergens';
import styles from './ConfirmEdit.module.css';

interface ConfirmEditProps {
  product: Product;
  onConfirm: (finalProduct: Product) => void;
  onRetake: () => void;
}

export default function ConfirmEdit({ product, onConfirm, onRetake }: ConfirmEditProps) {
  const [items, setItems] = useState<string[]>(product.ingredientsList ?? []);

  const allergens = useMemo(() => findAllergens(items), [items]);

  const updateItem = (index: number, value: string) =>
    setItems((prev) => prev.map((item, i) => (i === index ? value : item)));

  const removeItem = (index: number) =>
    setItems((prev) => prev.filter((_, i) => i !== index));

  const addItem = () => setItems((prev) => [...prev, '']);

  const handleConfirm = () => {
    const cleaned = items.map((i) => i.trim()).filter((i) => i.length > 0);
    onConfirm({
      ...product,
      ingredientsList: cleaned,
      ingredients: cleaned.join(', '),
      allergens,
      found: cleaned.length > 0,
    });
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.heading}>Check the ingredients</h2>
      <p className={styles.subtext}>
        OCR can misread small print. Fix any errors and remove non-ingredients, then confirm.
      </p>

      {allergens.length > 0 && (
        <div className={styles.allergenBanner}>
          <strong>Flagged:</strong> {allergens.join(', ')}
        </div>
      )}

      <ul className={styles.list}>
        {items.map((item, index) => (
          <li key={index} className={styles.row}>
            <input
              className={styles.input}
              value={item}
              onChange={(e) => updateItem(index, e.target.value)}
            />
            <button className={styles.removeBtn} onClick={() => removeItem(index)} aria-label="Remove">
              ×
            </button>
          </li>
        ))}
      </ul>

      <button className={styles.addBtn} onClick={addItem}>+ Add ingredient</button>

      <div className={styles.actions}>
        <button className={styles.secondary} onClick={onRetake}>Retake photo</button>
        <button className={styles.primary} onClick={handleConfirm}>Confirm</button>
      </div>
    </div>
  );
}