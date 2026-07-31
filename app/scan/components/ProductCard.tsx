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

  const hasAllergens = product.allergens && product.allergens.length > 0;

  return (
    <div className={styles.card}>
      {product.imageUrl ? (
        <div className={styles.imageWrapper}>
          <img src={product.imageUrl} alt={product.name} className={styles.image} />
        </div>
      ) : (
        <div className={styles.imageWrapper} style={{ background: '#eee', color: '#888' }}>
          <p>No image available</p>
        </div>
      )}
      
      <div className={styles.content}>
        {product.brand && <span className={styles.brand}>{product.brand}</span>}
        <h2 className={styles.name}>{product.name || 'Scanned Product'}</h2>
        {product.barcode && <p className={styles.barcodeText}>Barcode: {product.barcode}</p>}
        
        {hasAllergens && (
          <div style={{ marginTop: '16px', padding: '12px', background: '#ffebee', borderLeft: '4px solid #f44336', borderRadius: '4px' }}>
            <h3 style={{ color: '#d32f2f', margin: '0 0 8px 0', fontSize: '1rem' }}>⚠️ Allergen Warning</h3>
            <div className={styles.allergenTags}>
              {product.allergens!.map((allergen, idx) => (
                <span key={idx} className={styles.allergenTag}>
                  {allergen}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className={styles.section}>
          <h3>Ingredients</h3>
          <p className={styles.ingredients} style={{ fontStyle: product.ingredients?.startsWith('No') ? 'italic' : 'normal' }}>
            {product.ingredients}
          </p>
        </div>

      </div>
    </div>
  );
}