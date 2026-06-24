'use client';

import { useState } from 'react';
import Head from 'next/head';


const product = {
  id: 'prod_001',
  handle: 'olive-oil-bottle',
  title: 'Premium Extra Virgin Olive Oil',
  brand: 'Terra Verde',
  sku: 'TV-EVOO-500',
  barcode: '1234567890123',
  price: 24.99,
  compareAtPrice: 32.99,
  currency: 'USD',
  available: true,
  inventory: 48,
  weight: '500ml',
  rating: 4.8,
  reviewCount: 127,

  shortDescription:
    'Cold-pressed from hand-picked olives harvested at peak ripeness. Rich, fruity flavour with a peppery finish — perfect for drizzling, dipping, and fine cooking.',

  description: `<p>Our Extra Virgin Olive Oil is sourced exclusively from century-old olive groves in the sun-drenched valleys of Andalusia, Spain. Every bottle is cold-pressed within hours of harvest to lock in the full spectrum of polyphenols, antioxidants, and that unmistakable grassy-peppery aroma.</p>
<p>Acidity: &lt; 0.2% — well below the 0.8% threshold for extra virgin status. Every batch is independently tested and certified by the International Olive Council.</p>
<ul>
  <li>Single-origin, estate-bottled</li>
  <li>Cold-pressed within 4 hours of harvest</li>
  <li>IOC & PDO certified</li>
  <li>Smoke point 210 °C / 410 °F</li>
  <li>Best before: 18 months from harvest date</li>
</ul>`,

  images: [
    {
      id: 'img_01',
      src: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80',
      alt: 'Premium olive oil bottle front view',
      position: 1,
    },
  
    {
      id: 'img_04',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYFVlndcporT7nSTMF_yrYEUH0JbPFEgg41A&s',
      alt: 'Olive grove at golden hour',
      position: 4,
    },
  ],

  variants: [
    { id: 'var_01', title: '250ml', price: 14.99, compareAtPrice: 18.99, available: true, sku: 'TV-EVOO-250' },
    { id: 'var_02', title: '500ml', price: 24.99, compareAtPrice: 32.99, available: true, sku: 'TV-EVOO-500' },
    { id: 'var_03', title: '1 Litre', price: 42.99, compareAtPrice: 54.99, available: true, sku: 'TV-EVOO-1L' },
    { id: 'var_04', title: '3 Litre Tin', price: 109.99, compareAtPrice: null, available: false, sku: 'TV-EVOO-3L' },
  ],

  options: [
    {
      name: 'Size',
      values: ['250ml', '500ml', '1 Litre', '3 Litre Tin'],
    },
  ],

  tags: ['organic', 'cold-pressed', 'spain', 'extra-virgin', 'vegan', 'gluten-free'],

  category: {
    id: 'cat_01',
    name: 'Oils & Vinegars',
    handle: 'oils-vinegars',
    breadcrumb: ['Home', 'Pantry', 'Oils & Vinegars'],
  },

  vendor: {
    name: 'Terra Verde Imports',
    location: 'Seville, Spain',
    since: 2008,
  },

  shippingInfo: {
    freeShippingThreshold: 50,
    estimatedDays: '3–5 business days',
    expressAvailable: true,
    expressPrice: 8.99,
  },

  returnPolicy: '30-day hassle-free returns. Unopened bottles only.',

  nutritionFacts: {
    servingSize: '1 tbsp (14g)',
    calories: 120,
    totalFat: '14g',
    saturatedFat: '2g',
    polyunsaturatedFat: '1.5g',
    monounsaturatedFat: '10g',
    sodium: '0mg',
    totalCarbohydrate: '0g',
    protein: '0g',
  },

  reviews: [
    {
      id: 'rev_01',
      author: 'Sofia M.',
      rating: 5,
      date: '2024-11-12',
      title: 'Best olive oil Ive ever tasted',
      body: 'Absolutely incredible flavour. I use it as a finishing oil on everything — pasta, bruschetta, even vanilla ice cream. Worth every penny.',
      verified: true,
    },
    {
      id: 'rev_02',
      author: 'James K.',
      rating: 5,
      date: '2024-10-30',
      title: 'Restaurant quality at home',
      body: 'I run a small bistro and started using this for our bread service. Customers keep asking where we source it. The peppery finish is perfect.',
      verified: true,
    },
    {
      id: 'rev_03',
      author: 'Priya D.',
      rating: 4,
      date: '2024-10-05',
      title: 'Fantastic quality, packaging could improve',
      body: 'The oil itself is exceptional — fruity, fresh, zero bitterness. Lost one star because the bottle arrived without any protective wrap. Luckily no damage.',
      verified: true,
    },
  ],

 

  seo: {
    title: 'Premium Extra Virgin Olive Oil | Terra Verde',
    description:
      'Cold-pressed single-origin extra virgin olive oil from Andalusia, Spain. IOC certified, &lt;0.2% acidity, rich fruity flavour. Free shipping on orders over $50.',
    keywords: 'extra virgin olive oil, cold pressed, Spanish olive oil, premium cooking oil',
  },

  schema: {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Premium Extra Virgin Olive Oil',
    brand: { '@type': 'Brand', name: 'Terra Verde' },
    offers: {
      '@type': 'Offer',
      price: '24.99',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '127',
    },
  },
};
// ─── END OF DATA ──────────────────────────────────────────────────────────

function StarRating({ rating, max = 5, size = 16 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 2 }}>
      {Array.from({ length: max }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i < Math.round(rating) ? '#f59e0b' : '#d1d5db'}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

export default function ProductDetail() {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[1]);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [cartMsg, setCartMsg] = useState('');

  const discount = selectedVariant.compareAtPrice
    ? Math.round(((selectedVariant.compareAtPrice - selectedVariant.price) / selectedVariant.compareAtPrice) * 100)
    : 0;

  function handleAddToCart() {
    setCartMsg(`✓ Added ${quantity}× ${selectedVariant.title} to cart`);
    setTimeout(() => setCartMsg(''), 3000);
  }

  const styles = {
    page: { fontFamily: "'Segoe UI', system-ui, sans-serif", color: '#1a1a1a', background: '#fafaf9', minHeight: '100vh' },
    container: { maxWidth: 1200, margin: '0 auto', padding: '0 20px' },
    nav: { background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '12px 0' },
    navInner: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6b7280' },
    navSep: { color: '#d1d5db' },
    navCurrent: { color: '#1a1a1a', fontWeight: 500 },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, padding: '40px 0' },
    // Gallery
    galleryWrap: { display: 'flex', flexDirection: 'column', gap: 12 },
    mainImg: { width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 12, background: '#f3f4f6' },
    thumbRow: { display: 'flex', gap: 8 },
    thumb: (active) => ({
      width: 72, height: 72, objectFit: 'cover', borderRadius: 8, cursor: 'pointer',
      border: active ? '2px solid #16a34a' : '2px solid transparent',
      opacity: active ? 1 : 0.7, transition: 'all .15s',
    }),
    // Product info
    badge: { display: 'inline-block', background: '#dcfce7', color: '#15803d', fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99, marginBottom: 10, letterSpacing: 0.5, textTransform: 'uppercase' },
    title: { fontSize: 28, fontWeight: 700, lineHeight: 1.25, margin: '0 0 6px' },
    brand: { fontSize: 14, color: '#6b7280', margin: '0 0 12px' },
    ratingRow: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 },
    ratingNum: { fontWeight: 600, fontSize: 14 },
    ratingCount: { fontSize: 13, color: '#6b7280', textDecoration: 'underline', cursor: 'pointer' },
    priceRow: { display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 20 },
    price: { fontSize: 32, fontWeight: 800, color: '#1a1a1a' },
    comparePrice: { fontSize: 18, color: '#9ca3af', textDecoration: 'line-through' },
    discountBadge: { background: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, padding: '3px 8px', borderRadius: 6 },
    shortDesc: { fontSize: 15, color: '#374151', lineHeight: 1.6, marginBottom: 24, borderLeft: '3px solid #16a34a', paddingLeft: 14 },
    label: { fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: '#6b7280', marginBottom: 8 },
    variantGrid: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 },
    variantBtn: (selected, available) => ({
      padding: '8px 16px', borderRadius: 8, border: selected ? '2px solid #16a34a' : '2px solid #e5e7eb',
      background: selected ? '#f0fdf4' : available ? '#fff' : '#f9fafb',
      color: available ? (selected ? '#15803d' : '#1a1a1a') : '#9ca3af',
      fontWeight: selected ? 700 : 500, fontSize: 14, cursor: available ? 'pointer' : 'not-allowed',
      textDecoration: available ? 'none' : 'line-through', transition: 'all .15s',
    }),
    qtyRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 },
    qtyBtn: { width: 36, height: 36, borderRadius: 8, border: '1px solid #e5e7eb', background: '#fff', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    qtyNum: { fontSize: 16, fontWeight: 600, minWidth: 32, textAlign: 'center' },
    btnRow: { display: 'flex', gap: 12, marginBottom: 16 },
    addBtn: { flex: 1, padding: '14px 20px', borderRadius: 10, border: 'none', background: '#16a34a', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer' },
    buyBtn: { flex: 1, padding: '14px 20px', borderRadius: 10, border: '2px solid #1a1a1a', background: '#1a1a1a', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer' },
    cartMsg: { background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', padding: '10px 14px', borderRadius: 8, fontSize: 14, marginBottom: 16 },
    metaGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 },
    metaCard: { background: '#f9fafb', borderRadius: 10, padding: '12px 14px' },
    metaTitle: { fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: '#6b7280', marginBottom: 4 },
    metaVal: { fontSize: 13, fontWeight: 600, color: '#1a1a1a' },
    tagRow: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 },
    tag: { background: '#f3f4f6', color: '#374151', fontSize: 12, padding: '4px 10px', borderRadius: 99 },
    // Tabs
    tabSection: { borderTop: '1px solid #e5e7eb', paddingTop: 40, marginTop: 20 },
    tabRow: { display: 'flex', gap: 0, borderBottom: '1px solid #e5e7eb', marginBottom: 30 },
    tabBtn: (active) => ({
      padding: '12px 20px', border: 'none', background: 'none', fontSize: 15,
      fontWeight: active ? 700 : 500, color: active ? '#16a34a' : '#6b7280',
      borderBottom: active ? '2px solid #16a34a' : '2px solid transparent',
      cursor: 'pointer', transition: 'all .15s', marginBottom: -1,
    }),
    descContent: { fontSize: 15, lineHeight: 1.8, color: '#374151' },
    // Nutrition
    nutritionTable: { width: '100%', borderCollapse: 'collapse', fontSize: 14 },
    // Reviews
    reviewCard: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20, marginBottom: 14 },
    reviewHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
    reviewAuthor: { fontWeight: 700, fontSize: 15 },
    reviewDate: { fontSize: 12, color: '#9ca3af' },
    reviewTitle: { fontWeight: 600, fontSize: 15, marginBottom: 6 },
    reviewBody: { fontSize: 14, color: '#374151', lineHeight: 1.6 },
    verifiedBadge: { fontSize: 11, color: '#16a34a', fontWeight: 600, marginTop: 8 },
    // Related
    relatedSection: { borderTop: '1px solid #e5e7eb', padding: '48px 0' },
    relatedGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 24 },
    relatedCard: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', cursor: 'pointer', transition: 'box-shadow .15s' },
    relatedImg: { width: '100%', aspectRatio: '1/1', objectFit: 'cover' },
    relatedInfo: { padding: '14px 16px' },
    relatedTitle: { fontSize: 14, fontWeight: 600, marginBottom: 4 },
    relatedPrice: { fontSize: 15, fontWeight: 700, color: '#16a34a' },
    sectionTitle: { fontSize: 22, fontWeight: 700, marginBottom: 4 },
  };

  return (
    <>
      {/* SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(product.schema) }}
      />

      <div style={styles.page}>
        {/* Breadcrumb */}
        

        {/* Main Product Grid */}
        <div style={styles.container}>
          <div style={styles.grid}>
            {/* Gallery */}
            <div style={styles.galleryWrap}>
              <img src={selectedImage.src} alt={selectedImage.alt} style={styles.mainImg} />
              <div style={styles.thumbRow}>
                {product.images.map((img) => (
                  <img
                    key={img.id}
                    src={img.src}
                    alt={img.alt}
                    style={styles.thumb(selectedImage.id === img.id)}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <span style={styles.badge}>✓ In Stock — {product.inventory} left</span>
              <h1 style={styles.title}>{product.title}</h1>
              <p style={styles.brand}>by {product.brand} · {product.vendor.location}</p>

              <div style={styles.ratingRow}>
                <StarRating rating={product.rating} />
                <span style={styles.ratingNum}>{product.rating}</span>
                <span style={styles.ratingCount}>({product.reviewCount} reviews)</span>
              </div>

              <div style={styles.priceRow}>
                <span style={styles.price}>${selectedVariant.price.toFixed(2)}</span>
                {selectedVariant.compareAtPrice && (
                  <span style={styles.comparePrice}>${selectedVariant.compareAtPrice.toFixed(2)}</span>
                )}
                {discount > 0 && <span style={styles.discountBadge}>Save {discount}%</span>}
              </div>

              <p style={styles.shortDesc}>{product.shortDescription}</p>

              {/* Variant Selector */}
              <div style={{ marginBottom: 24 }}>
                <p style={styles.label}>Size — {selectedVariant.title}</p>
                <div style={styles.variantGrid}>
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      style={styles.variantBtn(selectedVariant.id === v.id, v.available)}
                      onClick={() => v.available && setSelectedVariant(v)}
                      disabled={!v.available}
                    >
                      {v.title}
                      {!v.available && ' — Sold out'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div style={styles.qtyRow}>
                <p style={{ ...styles.label, margin: 0 }}>Qty</p>
                <button style={styles.qtyBtn} onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span style={styles.qtyNum}>{quantity}</span>
                <button style={styles.qtyBtn} onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              {/* CTA Buttons */}
              <div style={styles.btnRow}>
                <button style={styles.addBtn} onClick={handleAddToCart}>Add to Cart</button>
                <button style={styles.buyBtn}>Buy Now</button>
              </div>

              {cartMsg && <div style={styles.cartMsg}>{cartMsg}</div>}

              {/* Meta info */}
              <div style={styles.metaGrid}>
                <div style={styles.metaCard}>
                  <p style={styles.metaTitle}>🚚 Shipping</p>
                  <p style={styles.metaVal}>{product.shippingInfo.estimatedDays}</p>
                </div>
                <div style={styles.metaCard}>
                  <p style={styles.metaTitle}>🎁 Free shipping</p>
                  <p style={styles.metaVal}>Orders over ${product.shippingInfo.freeShippingThreshold}</p>
                </div>
                <div style={styles.metaCard}>
                  <p style={styles.metaTitle}>↩ Returns</p>
                  <p style={styles.metaVal}>30-day policy</p>
                </div>
                <div style={styles.metaCard}>
                  <p style={styles.metaTitle}>📦 SKU</p>
                  <p style={styles.metaVal}>{selectedVariant.sku}</p>
                </div>
              </div>

              {/* Tags */}
              <div style={styles.tagRow}>
                {product.tags.map((t) => (
                  <span key={t} style={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs — Description / Nutrition / Reviews */}
        <div style={{ background: '#fff', marginBottom: 30 }}>
          <div style={styles.container}>
            <div style={styles.tabSection}>
              <div style={styles.tabRow}>
                {['description', 'nutrition', 'reviews'].map((tab) => (
                  <button key={tab} style={styles.tabBtn(activeTab === tab)} onClick={() => setActiveTab(tab)}>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {tab === 'reviews' && ` (${product.reviews.length})`}
                  </button>
                ))}
              </div>

              {activeTab === 'description' && (
                <div style={styles.descContent} dangerouslySetInnerHTML={{ __html: product.description }} />
              )}

              {activeTab === 'nutrition' && (
                <div style={{ maxWidth: 400 }}>
                  <h3 style={{ marginBottom: 16 }}>Nutrition Facts</h3>
                  <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>Serving size: {product.nutritionFacts.servingSize}</p>
                  <table style={styles.nutritionTable}>
                    <tbody>
                      {Object.entries(product.nutritionFacts)
                        .filter(([k]) => k !== 'servingSize')
                        .map(([key, val]) => (
                          <tr key={key} style={{ borderBottom: '1px solid #e5e7eb' }}>
                            <td style={{ padding: '8px 0', color: '#374151' }}>
                              {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                            </td>
                            <td style={{ padding: '8px 0', fontWeight: 600, textAlign: 'right' }}>{val}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, padding: '30px 34px ', background: '#f9fafb', borderRadius: 12 }}>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ fontSize: 48, fontWeight: 800, margin: 0, lineHeight: 1 }}>{product.rating}</p>
                      <StarRating rating={product.rating} size={20} />
                      <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>{product.reviewCount} reviews</p>
                    </div>
                  </div>
                  {product.reviews.map((rev) => (
                    <div key={rev.id} style={styles.reviewCard}>
                      <div style={styles.reviewHeader}>
                        <div>
                          <p style={styles.reviewAuthor}>{rev.author}</p>
                          <StarRating rating={rev.rating} size={14} />
                        </div>
                        <span style={styles.reviewDate}>{rev.date}</span>
                      </div>
                      <p style={styles.reviewTitle}>{rev.title}</p>
                      <p style={styles.reviewBody}>{rev.body}</p>
                      {rev.verified && <p style={styles.verifiedBadge}>✓ Verified Purchase</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}

      </div>
    </>
  );
}