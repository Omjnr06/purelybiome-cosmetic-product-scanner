// components/ProductCard.tsx
import { Product } from '@/lib/types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  if (!product.found) {
    return (
      <div className={styles.errorCard}>
        <h3>Product Not Found</h3>
        <p>We couldn't find barcode <strong>{product.barcode}</strong> in the database.</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      {product.imageUrl && (
        <div className={styles.imageWrapper}>
          <img src={product.imageUrl} alt={product.name} className={styles.image} />
        </div>
      )}
      
      <div className={styles.content}>
        {product.brand && <span className={styles.brand}>{product.brand}</span>}
        <h2 className={styles.name}>{product.name}</h2>
        <p className={styles.barcodeText}>Barcode: {product.barcode}</p>
        
        {product.ingredients && (
          <div className={styles.section}>
            <h3>Ingredients (INCI)</h3>
            <p className={styles.ingredients}>{product.ingredients}</p>
          </div>
        )}

        {product.allergens && product.allergens.length > 0 && (
          <div className={styles.section}>
            <h3>Potential Allergens</h3>
            <div className={styles.allergenTags}>
              {product.allergens.map((allergen, idx) => (
                <span key={idx} className={styles.allergenTag}>
                  {allergen.replace('en:', '')}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}