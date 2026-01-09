import React from "react";

export default function ProductCard({ product }) {
  return (
    <article className="card" aria-label={product.name}>
      <div className="media" role="img" aria-label={product.name + " Bild"}>
        <div className="media-inner">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            "🍎"
          )}
        </div>
      </div>

      <div className="card-body">
        <div className="line">
          <div className="title">
            {product.name} {product.bio && <span className="badge">BIO</span>}
          </div>

          <div className="price-badge">CHF {product.price.toFixed(2)}</div>
        </div>

        <div className="muted meta">{product.brand} • {product.distance} km • {product.origin}</div>

        <div className="muted">Haltbarkeit: {product.expiryDays} Tage</div>
      </div>
    </article>
  );
}
